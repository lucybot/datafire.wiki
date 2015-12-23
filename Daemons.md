DataFire Daemons automate the movement and processing of data between APIs, databases, and other web services. After connecting Links like Gmail, Trello, MongoDB, and GitHub, you can schedule Daemons to run every day, hour, or minute.

[Create a new Daemon](https://datafire.io/editor)

[Explore Daemons](https://datafire.io/explore)

## Getting Started
The easiest way to get started is to choose and modify an [existing Daemon](https://datafire.io/explore). You can also visit the [Getting Started](Getting Started) page to read about how to build your own.

## Requests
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

## Scheduling
DataFire Daemons can be scheduled to run automatically on a precise schedule. Different tiers expose different levels of granularity.

To schedule a Daemon, open it in [the editor](https://datafire.io/editor) by clicking its edit button in [the dashboard](https://datafire.io/dashboard) or opening a pre-built Daemon from the [explore page](https://datafire.io/explore). When you click the "Save" button, the schedule will appear in a popup.

### Free tier
You can schedule a Daemon to fire up to **once per day**. Check the specific days of the week you want the Daemon to fire (or leave them all blank to fire every day), and select the time of day it should fire.

### Paid tiers
Paid tiers grant you fine-grained access to Daemon scheduling. Scheduling works similar to [cron](https://en.wikipedia.org/wiki/Cron) in that you can specify the exact times you want your Daemon to fire.

You can specify the following fields in your schedule:
* second *(Custom deployments only)*
* minute *(Business tier and above)*
* hour
* dayOfWeek
* dayOfMonth
* month

Each field is a list of numbers - when the current time matches those numbers exactly, the Daemon will fire. Blank fields are treated with the following rules
* If all fields are left blank, the Daemon will never fire
* If an unspecified field is *less granular* than a specified field, it is treated as a *wildcard*
* If an unspecified field is *more granular* than a specified field, it is treated as "0"

This might sound confusing, but some examples should help to clear things up:

To fire at 5:30AM and 8:30AM on Monday and Tuesday:
* minute: 30
* hour: 5,8
* dayOfWeek: 1,2

To fire every hour, on the hour:
* minute: 0

or equivalently:
* hour: 0,1,2,3,4,5,...,23

To fire at 20 minutes past the hour, every hour, only in January:
* minute: 20
* month: 1

### Indexing
DataFire uses the same indices for time periods as [JavaScript Dates](http://www.w3schools.com/jsref/jsref_obj_date.asp) and [MomentJS](http://momentjs.com).  Specifically:
* second: 0 = start
* minute: 0 = start
* hour: 0 = midnight 
* dayOfWeek: 0 = Sunday
* dayOfMonth: 1 = First day of month (0 is undefined)
* month: 0 = January
