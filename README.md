# The Librarian

### Server

`src/config/db.ts`: MongoDB connection
`src/app.ts`: Express app: middlewares, routes, error handling
`src/server.ts`: Entry point: connect the DB, then listen

```bash
src/
├── services/establishmentService.js
├── utils/escapeRegex.js
├── utils/withBookCounts.js
├── validations/establishmentValidation.js
├── controllers/
│   ├── establishmentController.js
│   └── admin/adminEstablishmentController.js
└── routes/
    ├── establishmentRoutes.js
    └── admin/
        ├── index.js
        └── establishmentRoutes.js
```