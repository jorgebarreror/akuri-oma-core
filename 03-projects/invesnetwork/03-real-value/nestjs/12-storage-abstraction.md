# Storage Abstraction

## What it is

A **universal interface for storing and retrieving files** — regardless of where the bytes actually live. The system can store files in Firebase Storage (for production), local filesystem (for development), or any other storage backend, without changing the code that uses it.

## What it does

- **Read**: Retrieve a file's contents
- **Write**: Store a file
- **Delete**: Remove a file
- **Stat**: Get file metadata (size, type, last modified)
- **Exists**: Check if a file exists
- **Move/Copy**: Relocate or duplicate files
- **List**: Browse files in a directory

### Available drivers

| Driver | Use case |
|--------|----------|
| Firebase Storage | Production (cloud-hosted, scalable) |
| Local Filesystem | Development and testing |
| S3 | Planned (AWS/compatible object storage) |

## How it's implemented

1. **StorageDriver interface** defines the contract: `read()`, `write()`, `delete()`, `stat()`, `exists()`, `move()`, `copy()`, `list()`
2. **FirebaseStorageDriver** implements the interface using Firebase Admin SDK
3. **LocalStorageDriver** implements the interface using Node.js `fs` module
4. **StorageRegistry** selects the active driver based on environment configuration
5. **StorageDriversModule** wires everything as a NestJS module with DI tokens

### How file upload works

1. User uploads a property image
2. Controller receives the file
3. `FILE_STORAGE_PORT` (the port token) is injected — the controller doesn't know which driver is active
4. The active driver (Firebase or Local) stores the file
5. The file URL is saved to the database
6. Later, when the image is requested, the same driver retrieves it

## Why it matters

- **Environment flexibility**: Same code works in dev (local) and production (Firebase)
- **Testability**: Tests can use a mock driver without touching real storage
- **Future-proof**: Switching to S3 or another provider requires only a new driver — no business code changes
- **Cost optimization**: Different drivers for different environments (local is free, Firebase scales)
- **Consistency**: One interface means one way to handle files everywhere

## Technical reasons

- Interface-based design (Hexagonal Architecture) decouples business logic from infrastructure
- The registry pattern allows runtime driver selection based on environment
- DI tokens (`FILE_STORAGE_PORT`) mean controllers never import concrete drivers
- Adding a new driver is a single file + registration — minimal integration cost
