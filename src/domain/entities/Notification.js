export class Notification {
  constructor({ id, user_id, message, sent_at, devicetoken }) {
    this.id = id;
    this.user_id = user_id;
    this.message = message;
    this.sent_at = sent_at || null;
    this.devicetoken = devicetoken || null;
  }

  markAsSent() {
    this.sent_at = new Date();
  }

  isSent() {
    return this.sent_at !== null;
  }
}
