DataFire performs all the low-level work necessary to call a given API. You simply need to supply your parameters, and DataFire will authenticate and construct the request.

Each step in the Dataflow calls a single endpoint of a particular API. In the editor, if you click on a step, you'll see a text editor where you can construct the request. You should write a function that returns a JavaScript object with your parameters. For instance, to get the feed from a particular subreddit:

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

## Features
We provide a handful of features and libraries to make it easier to work with DataFire.

### console.log
While DataFire doesn't support access to all of JavaScript's APIs, we've mocked `console.log` to help you debug your Dataflows. When the Dataflow is run in the browser, log statements will be shown above the API response.

### Libraries
DataFire scripts have access to [momentjs](http://momentjs.com/) for working with dates/times, and [lodash](https://lodash.com/docs) for manipulating data.

If there are any additional libraries you'd like to see, [let us know](mailto:info@datafire.io)!

```js
function request(data) {
  return {
    ids: _.pluck(data[0], 'id'),
    start_date: moment().subtract(1, 'day').format('YYYY-MM-DDDD'),
  }
}
```

### Storage
You're allotted 100KB of storage in each Dataflow. This allows you to persist JSON serializable data between fires, e.g. to keep track of what items you've seen, or to iterate over different pages each time to the Dataflow runs.

For instance, the following request will get page 1 the first time the Dataflow runs, page 2 the second time, and so on:

```js
function request(data) {
  storage.page = storage.page || 0;
  return {
    page: ++storage.page,
  }
}
```

Note that if you're running the Dataflow in your browser, you will need to **save the Dataflow** if you want changes to the `storage` variable to be pushed to the server.

### Globals
Use the `global` variable to share data and functions between different steps of the Dataflow.

##### Step 1
```js
function request(data) {
  global.isComment = function(item) {
    return item.type === 'comment';
  }

  return {
    comments: data[0].items.filter(global.isComment),
  }  
}
```

##### Step 2
```js
function request(data) {
  return {
    comments: data[1].items.filter(global.isComment),
  }
}
```