import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';
import { resolvePlayerCollisions, type CylinderObstacle } from './collision';

const EYE_HEIGHT = 1.75;
const GRAVITY = 20;
const JUMP_VELOCITY = 7.2;

export function FirstPersonController({
  radius = 22,
  obstacles = [],
  spawn = [0, EYE_HEIGHT, 13.5] as [number, number, number],
  lookTarget = [0, 2.2, 0] as [number, number, number],
}: {
  radius?: number;
  obstacles?: CylinderObstacle[];
  spawn?: [number, number, number];
  lookTarget?: [number, number, number];
}) {
  const { camera, gl } = useThree();
  const {
    paused,
    mapOpen,
    previewGateway,
    activeAgent,
    activeExhibit,
    tourActive,
    sensitivity,
    invertLook,
    setPaused,
    setMapOpen,
    setPointerLocked,
    triggerInteract,
    mobileInput,
    currentRealm,
  } = useWorld();

  const keys = useRef<Record<string, boolean>>({});
  const yaw = useRef(0);
  const pitch = useRef(0);
  const velY = useRef(0);
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const fwd = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3(0, 1, 0));

  const overlayOpen = paused || mapOpen || !!previewGateway || !!activeAgent || !!activeExhibit;

  // Release pointer lock whenever an overlay opens
  useEffect(() => {
    if (overlayOpen && document.pointerLockElement === gl.domElement) {
      try {
        document.exitPointerLock?.();
      } catch {
        // Ignore browser exit errors
      }
    }
  }, [overlayOpen, gl.domElement]);

  // Reset spawn on realm change
  useEffect(() => {
    camera.position.set(spawn[0], spawn[1], spawn[2]);
    const dir = new THREE.Vector3(
      lookTarget[0] - spawn[0],
      lookTarget[1] - spawn[1],
      lookTarget[2] - spawn[2]
    ).normalize();
    yaw.current = Math.atan2(-dir.x, -dir.z);
    pitch.current = Math.asin(THREE.MathUtils.clamp(dir.y, -0.8, 0.8));
    velY.current = 0;
    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch.current, yaw.current, 0);
  }, [currentRealm, camera, spawn[0], spawn[1], spawn[2], lookTarget[0], lookTarget[1], lookTarget[2]]);

  // Keyboard bindings (Escape inside modals is handled by AccessibleDialog)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      keys.current[code] = true;

      if (code === 'Escape' && !overlayOpen) {
        setPaused(true);
      } else if (code === 'KeyE' && !overlayOpen) {
        triggerInteract();
      } else if (code === 'KeyM' && !paused && !activeAgent && !activeExhibit) {
        setMapOpen(!mapOpen);
      } else if (code === 'KeyL' && !overlayOpen && !tourActive) {
        // Optional keyboard toggle for desktop pointer lock
        if (document.pointerLockElement === gl.domElement) {
          document.exitPointerLock?.();
        } else {
          try {
            gl.domElement.requestPointerLock?.();
          } catch {
            // Drag-look fallback remains active
          }
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    paused,
    mapOpen,
    activeAgent,
    activeExhibit,
    overlayOpen,
    tourActive,
    gl.domElement,
    setPaused,
    setMapOpen,
    triggerInteract,
  ]);

  // Pointer lock state + double-click lock + drag-look fallback
  useEffect(() => {
    const el = gl.domElement;
    const onLockChange = () => {
      setPointerLocked(document.pointerLockElement === el);
    };
    const onDblClick = () => {
      if (overlayOpen || tourActive) return;
      try {
        el.requestPointerLock?.();
      } catch {
        // Fallback drag-look stays usable
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (overlayOpen || tourActive || e.button !== 0) return;
      isDragging.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => {
      isDragging.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (overlayOpen || tourActive) return;
      let dx = 0;
      let dy = 0;
      if (document.pointerLockElement === el) {
        dx = e.movementX;
        dy = e.movementY;
      } else if (isDragging.current) {
        dx = e.clientX - lastMouse.current.x;
        dy = e.clientY - lastMouse.current.y;
        lastMouse.current = { x: e.clientX, y: e.clientY };
      } else {
        return;
      }
      const scale = 0.0028 * sensitivity;
      const ySign = invertLook ? -1 : 1;
      yaw.current -= dx * scale;
      pitch.current = THREE.MathUtils.clamp(pitch.current - dy * scale * ySign, -1.15, 1.15);
    };

    document.addEventListener('pointerlockchange', onLockChange);
    el.addEventListener('dblclick', onDblClick);
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    return () => {
      document.removeEventListener('pointerlockchange', onLockChange);
      el.removeEventListener('dblclick', onDblClick);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      setPointerLocked(false);
    };
  }, [gl.domElement, overlayOpen, tourActive, sensitivity, invertLook, setPointerLocked]);

  useFrame((_, rawDelta) => {
    if (overlayOpen || tourActive) return;
    const dt = Math.min(rawDelta, 0.05);

    // Mobile swipe camera delta
    if (mobileInput.current.lookDX !== 0 || mobileInput.current.lookDY !== 0) {
      const scale = 0.0045 * sensitivity;
      const ySign = invertLook ? -1 : 1;
      yaw.current -= mobileInput.current.lookDX * scale;
      pitch.current = THREE.MathUtils.clamp(
        pitch.current - mobileInput.current.lookDY * scale * ySign,
        -1.15,
        1.15
      );
      mobileInput.current.lookDX = 0;
      mobileInput.current.lookDY = 0;
    }

    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch.current, yaw.current, 0);

    // Movement vector
    let moveZ = 0;
    let moveX = 0;
    if (keys.current['KeyW'] || keys.current['ArrowUp']) moveZ += 1;
    if (keys.current['KeyS'] || keys.current['ArrowDown']) moveZ -= 1;
    if (keys.current['KeyD'] || keys.current['ArrowRight']) moveX += 1;
    if (keys.current['KeyA'] || keys.current['ArrowLeft']) moveX -= 1;

    moveX += mobileInput.current.moveX;
    moveZ += mobileInput.current.moveY;

    const len = Math.hypot(moveX, moveZ);
    if (len > 1) {
      moveX /= len;
      moveZ /= len;
    }

    const isRunning = keys.current['ShiftLeft'] || keys.current['ShiftRight'] || mobileInput.current.run;
    const speed = isRunning ? 9.5 : 5.5;

    fwd.current.set(-Math.sin(yaw.current), 0, -Math.cos(yaw.current)).normalize();
    right.current.crossVectors(fwd.current, up.current).normalize();

    const nextX = camera.position.x + (fwd.current.x * moveZ + right.current.x * moveX) * speed * dt;
    const nextZ = camera.position.z + (fwd.current.z * moveZ + right.current.z * moveX) * speed * dt;

    const resolved = resolvePlayerCollisions(nextX, nextZ, radius, obstacles);
    camera.position.x = resolved.x;
    camera.position.z = resolved.z;

    // Jump & gravity
    const grounded = camera.position.y <= EYE_HEIGHT + 0.01;
    if (grounded && (keys.current['Space'] || mobileInput.current.jump)) {
      velY.current = JUMP_VELOCITY;
      mobileInput.current.jump = false;
    }
    velY.current -= GRAVITY * dt;
    camera.position.y += velY.current * dt;
    if (camera.position.y < EYE_HEIGHT) {
      camera.position.y = EYE_HEIGHT;
      velY.current = 0;
    }
  });

  return null;
}
