const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    company: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "Interested", "Follow-up", "Closed"],
      default: "active",
    },
  },
  { timestamps: true },
);

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
