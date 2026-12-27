# Database and data model

## Principle

Use static content files when they are sufficient. Introduce persistent storage only for a concrete need such as dynamic agent status, secure sessions, rate limiting or managed content.

## Core entities

### PortfolioContent
- id
- contentType
- title
- summary
- body
- status
- visibility
- source/evidence reference
- updatedAt

### Project
- id
- name
- summary
- purpose
- contribution
- status: live / prototype / experiment / archived / planned
- technology
- publicLinks
- approvedMedia
- verificationDate

### Destination
- id
- name
- description
- sceneReference
- compactRoute
- interactables

### AgentProfile
- id
- name
- publicRole
- publicCapabilities
- publicLimitations
- personalityProfileRef
- serviceStatus
- relatedProjects
- lastVerifiedAt

### AgentSession (only if required)
- id
- agentId
- anonymousSessionTokenHash
- createdAt
- expiresAt
- usageCounters

## Data classification

- Public: approved bio, public project summaries, public links.
- Internal: implementation notes, private planning and non-public architecture.
- Restricted: credentials, private client data, personal memory, financial/employee records.

Only public data belongs in the visitor-facing experience.
