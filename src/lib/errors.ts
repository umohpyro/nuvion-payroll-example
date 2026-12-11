/** An error whose message is safe and useful to show the operator. Anything else is logged and replaced with a generic message. */
export class UserError extends Error {}

/** The server or the visitor's settings are not set up. */
export class ConfigError extends Error {}
