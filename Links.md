Links are the APIs, Databases, and RSS feeds you connect together to make a Dataflow. While there are over 200 public Links already available, you can use the Link editor to add your own.

## Adding an API
We support importing APIs from the following formats:
* Swagger (1.x and 2.0)
* RAML
* API Blueprint
* WADL
* I/O Docs

All APIs will be converted to Swagger 2.0, which you can view and edit by clicking "Show editor".

To add your API from an **existing definition**:
* Visit [the Link Editor](https://datafire.io/link?add=api)
* Enter the URL for your API's definition file
* Select your format
* Click "Import"
  * If you get an error, please file a bug against our open source project, [api-spec-converter](/lucybot/api-spec-converter)
* Click "Save"

To add your API **from scratch**:
* Visit [the Link Editor](https://datafire.io/link?add=api)
* Click "Show editor"
* Write a Swagger file for your API (a minimal definition is shown below)
  * See [swagger.io](swagger.io) for information about Swagger
  * See the [Swagger spec](https://github.com/swagger-api/swagger-spec/blob/master/versions/2.0.md) for features and formatting
  * You can use [Swagger Editor](http://editor.swagger.io/#/) for help designing and validating your Swagger file

### Authorization
DataFire supports three major authorization flows (the same supported by Swagger):
* Basic authorization (username/password)
* API Keys
* OAuth 2.0

For basic authorization and API keys, you'll just need to add a [securityDefinitions object](https://github.com/swagger-api/swagger-spec/blob/master/versions/2.0.md#securityDefinitionsObject) to your Swagger file.

For OAuth 2.0, you'll also need to contact info@datafire.io so that we can add DataFire as a client. Expected turnaround for OAuth 2.0 integrations is 24 hours.

We also support OAuth 1.0 on a case-by-case basis. Contact info@datafire.io for more information.

## Adding an RSS Feed
* Visit [the Link Editor](https://datafire.io/link?add=feed)
* Enter the URL for the RSS feed (e.g. https://www.reddit.com/.rss)
  * You can parametrize the path or host using brackets, e.g. https://www.reddit.com/r/{subreddit}/.rss
* Click "Save"

## Adding a Database
Database Links are currently in closed beta. If you'd like early access, send an e-mail to info@datafire.io