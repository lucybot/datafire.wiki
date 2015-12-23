DataFire Daemons automate the movement and processing of data between APIs, databases, and other web services. After connecting Links like Gmail, Trello, MongoDB, and GitHub, you can schedule Daemons to run every day, hour, or minute.

## Links

[Create a new Daemon](https://datafire.io/editor)

[Explore Daemons](https://datafire.io/explore)

## Scheduling
DataFire Daemons can be scheduled to run automatically on a precise schedule. Different tiers expose different levels of granularity.

To schedule a Daemon, open it in [the editor](datafire.io/editor) by clicking its edit button in [the dashboard](datafire.io/dashboard) or opening a pre-built Daemon from the [explore page](datafire.io/explore). When you click the "Save" button, the schedule will appear in a popup.

### Free tier
You can schedule a Daemon to fire up to **once per day**. Check the specific days of the week you want the Daemon to fire (or leave them all blank to fire every day), and select the time of day it should fire.

### Paid tiers
Paid tiers grant you fine-grained access to Daemon scheduling. Scheduling works similar to [cron](https://en.wikipedia.org/wiki/Cron) in that you can specify the exact times you want your Daemon to fire.

You can specify the following fields in your schedule:
* second (Custom deployments only)
* minute (Business tier and above)
* hour
* dayOfWeek
* dayOfMonth
* month

Each field is a list of numbers - when the current time matches those numbers exactly, the Daemon will fire. Blank fields are treated with the following rules
* If all fields are left blank, the Daemon will never 
* If a blank field is less granular than a specified field, it is treated as a wildcard
* If a blank field is more granular than a specified field, it is treated as empty

For example, to fire at 5:30AM and 8:30AM on Monday and Tuesday:
* minute: 33
* hour: 5,8
* dayOfWeek: 1,2

To fire on the hour, every hour:
* minute: 0

Or equivalently:
* hour: 0,1,2,3,4,5,...,23

Or to fire every minute:
* second: 0