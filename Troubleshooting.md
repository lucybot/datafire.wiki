## Support
You can e-mail support@datafire.io, visit [the help page](https://datafire.io/help), or [file a bug](https://github.com/bobby-brennan/datafire/issues/new). We're always happy to help, and will respond to all support requests within 24 hours (usually sooner!)

## Common Issues

### 401 or Unauthorized responses

Make sure you've authorized the API in question in the Settings section of the Daemon editor. If the API uses OAuth 2, you'll also see a list of scopes inside the authorization modal - be sure to check the box for any scopes that might be necessary for the operation you're trying to perform.

### Malformed responses

Currenlty we only support JSON and certain XML schemas as output. You may have to specify a format parameter in your request, e.g. `{format: 'json'}`.

### ECONNRESET

Your task is likely using too many resources and is being pre-empted. We are working on improving this debug message to be more descriptive. Please contact us if you're seeing this error repeatedly.