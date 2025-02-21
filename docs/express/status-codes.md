Status Codes Documentation
markdown
Copy
# HTTP Status Code Map

This document provides a comprehensive guide to HTTP status codes and their meanings. Use this as a reference to understand the appropriate status codes for the application.


## **1xx: Informational Responses**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 100         | Continue                         | Server received headers, awaiting body    |
| 101         | Switching Protocols              | Upgrading to WebSocket                    |



## **2xx: Success Responses**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 200         | OK                               | Successful GET request                    |
| 201         | Created                          | Resource created (POST)                   |
| 202         | Accepted                         | Request accepted for processing           |
| 204         | No Content                       | Resource deleted (DELETE)                 |


## **3xx: Redirection Responses**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 301         | Moved Permanently                | Resource permanently moved                |
| 302         | Found                            | Resource temporarily moved                |
| 304         | Not Modified                     | Resource not modified (caching)           |


## **4xx: Client Error Responses**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 400         | Bad Request                      | Invalid request body                      |
| 401         | Unauthorized                     | Missing or invalid authentication        |
| 403         | Forbidden                        | Client lacks permission                   |
| 404         | Not Found                        | Resource not found                        |
| 405         | Method Not Allowed               | Unsupported HTTP method                   |
| 409         | Conflict                         | Duplicate resource                        |
| 422         | Unprocessable Entity             | Validation errors                         |


## **5xx: Server Error Responses**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 500         | Internal Server Error            | Unexpected server error                   |
| 501         | Not Implemented                  | Unsupported functionality                 |
| 502         | Bad Gateway                      | Invalid response from upstream server     |
| 503         | Service Unavailable              | Server temporarily unavailable            |
| 504         | Gateway Timeout                  | Upstream server timeout                   |

---

## **Common Status Codes**

### **200 OK**
Used when a request is successful and the server returns data (e.g., fetching a list of drugs).

```typescript
res.status(200).json(drugs);
```

### 201 Created
Used when a new resource is successfully created (e.g., after creating a drug).

```typescript
res.status(201).json(newDrug);
```
### 202 Accepted
Used when the request has been accepted for processing but is not yet complete (e.g., for asynchronous operations).

```typescript
res.status(202).json({ message: "Request accepted for processing" });
```
### 204 No Content
Used when the request is successful but there is no content to return (e.g., after deleting a drug).

```typescript
res.status(204).send();
```
### 400 Bad Request
Used when the request is invalid or missing required parameters.

```typescript
res.status(400).json({ message: "Invalid request body" });
```
### 401 Unauthorized
Used when the client is not authenticated.

```typescript
res.status(401).json({ message: "Unauthorized" });
```
403 Forbidden
Used when the client does not have permission to access the resource.

```typescript
res.status(403).json({ message: "Forbidden" });
```
### 404 Not Found
Used when the requested resource does not exist.

```typescript
res.status(404).json({ message: "Drug not found" });
```
### 409 Conflict
Used when the request conflicts with the current state of the server (e.g., duplicate drug registration number).

```typescript
res.status(409).json({ message: "Drug with this registration number already exists" });
```
### 422 Unprocessable Entity
Used when the request contains validation errors.

```typescript
res.status(422).json({
  message: "Validation error",
  errors: validationErrors,
});
```
### 500 Internal Server Error
Used when an unexpected error occurs on the server.

```typescript 
res.status(500).json({ message: "Internal server error" });
```

## Example Usage in Controllers
Here’s how you might use these status codes in your controllers:

```typescript 
import { Request, Response } from "express";
import { DrugService } from "../services/DrugService";

export async function getDrugById(req: Request, res: Response) {
  const { id } = req.params;
  const service = new DrugService();

  try {
    const drug = await service.getDrugById(id);
    if (drug) {
      return res.status(200).json(drug); // 200 OK
    }
    return res.status(404).json({ message: "Drug not found" }); // 404 Not Found
  } catch (error) {
    console.error("Error fetching drug by ID:", error);
    return res.status(500).json({ message: "Internal server error" }); // 500 Internal Server Error
  }
}

export async function createDrug(req: Request, res: Response) {
  const service = new DrugService();

  try {
    const newDrug = await service.createDrug(req.body);
    return res.status(201).json(newDrug); // 201 Created
  } catch (error) {
    console.error("Error creating drug:", error);
    return res.status(500).json({ message: "Internal server error" }); // 500 Internal Server Error
  }
}
```

## **Summary Table**

| Status Code | Meaning                          | Example Use Case                          |
|-------------|----------------------------------|-------------------------------------------|
| 200         | OK                               | Successful GET request                    |
| 201         | Created                          | Resource created (POST)                   |
| 202         | Accepted                         | Request accepted for processing           |
| 204         | No Content                       | Resource deleted (DELETE)                 |
| 400         | Bad Request                      | Invalid request body                      |
| 401         | Unauthorized                     | Missing or invalid authentication        |
| 403         | Forbidden                        | Client lacks permission                   |
| 404         | Not Found                        | Resource not found                        |
| 409         | Conflict                         | Duplicate resource                        |
| 422         | Unprocessable Entity             | Validation errors                         |
| 500         | Internal Server Error            | Unexpected server error                   |