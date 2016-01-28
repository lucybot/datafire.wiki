DataFire Dataflows automate the movement and processing of data between APIs, databases, and other web services. After connecting Links like Gmail, Trello, MongoDB, and GitHub, you can schedule Dataflows to run every day, hour, or minute.

### Creating a Dataflow

You can create a new Dataflow at [https://datafire.io/editor](https://datafire.io/editor).

At each step, the Dataflow can execute one or more parallel requests to a given Link. The Dataflow also has access to the responses from all previous steps.

For example, for our first Step, we can get the RSS feed for a Reddit sub:
##### `GET www.reddit.com/r/{subreddit}/.rss`
```js
function request() {
  return {subreddit: 'all'}
}
```

The response from Reddit (a list of articles) will be available in the next Step. We can detect the topic of each article by adding DatumBox in the next Step:

##### `POST api.datumbox.com/1.0/TopicClassification.json`
```js
function request(data) {
  var redditStories = data[0].feed.entries;
  return redditStories.map(function(story) {
    return {text: story.title}
  })
}
```

Note that this time we're returning an *array* of requests to send to DatumBox - one for each story.

Finally, we can add the stories to a database for later processing:
##### `POST datafire.io/services/database/mongodb/documents`
```js
function request(data) {
  var redditStories = data[0].feed.entries;
  var topics = data[1].map(function(d) {return d.output.result});
  redditStories.forEach(function(story, index) {
    story.topic = topics[index];
  })
  return {
    collection: 'reddit',
    body: redditStories,
    many: true,
  }
}
```
