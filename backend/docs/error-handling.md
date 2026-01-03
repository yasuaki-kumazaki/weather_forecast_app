# Error Handling

## Error Format

All API errors return the same JSON structure:

```
{
  "ok": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Description"
  }
}
```

## Status Code Mapping

- 400 VALIDATION_ERROR – invalid request parameters
- 404 NOT_FOUND – route not found
- 503 UPSTREAM_UNAVAILABLE – external provider unavailable or network error
- 504 UPSTREAM_TIMEOUT – external provider timeout
- 500 INTERNAL_ERROR – unexpected server error

## Notes

- External provider errors are mapped to 5xx gateway/service errors.
- Raw upstream errors are not exposed.
