DataFire performs all the low-level work necessary to call a given API. You simply need to supply your parameters, and DataFire will authenticate and construct the request.

Each step in the Daemon calls a single endpoint of a particular API. In the editor, if you click on a step, you'll see a small text editor where you can construct the request. You should write a function that returns a JavaScript object with your parameters. For instance, to get the feed from a particular subreddit:

```js
function request(data) {
  return {subreddit: 'worldnews'}
}
```

You can also call the endpoint multiple times in a single step by **returning an array**:

```js
function request(data) {
  return [
    {subreddit: 'worldnews'},
    {subreddit: 'programming'},
    {subreddit: 'javascript'},
  ]
}
```

In subsequent steps, the API's response will be available in the `data` parameter. For instance, if the reddit call above was our first step, the list of stories returned will be in `data[0]`. If you send an array of requests (as in the second example), `data[0][0]` will contain the first response (r/worldnews stories), `data[0][1]` will contain the second response (r/programming stories), etc.

You can also return an empty array `[]` to skip calling a particular endpoint.
