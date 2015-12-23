## 401 or Unauthorized responses

Make sure you've authorized the API in question in the Settings section of the Daemon editor. If the API uses OAuth 2, you'll also see a list of scopes inside the authorization modal - be sure to check the box for any scopes that might be necessary for the operation you're trying to perform.

## Malformed responses

Currenlty we only support JSON and certain XML schemas as output. You may have to specify a format parameter in your request, e.g. `{format: 'json'}`.