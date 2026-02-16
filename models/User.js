const mongoose = require("mongoose");

// Email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Website must start with http:// or https://
const urlRegex = /^https?:\/\/.+/i;
// Zip format 12345-1234
const zipRegex = /^\d{5}-\d{4}$/;
// Phone format 1-123-123-1234
const phoneRegex = /^\d-\d{3}-\d{3}-\d{4}$/;
// City consist of letters + spaces only
const cityRegex = /^[A-Za-z ]+$/;

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name cannot be empty"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"]
    },
    username: {
      type: String,
      required: [true, "Username cannot be empty"],
      trim: true,
      minlength: [4, "Username must be at least 4 characters"],
      maxlength: [100, "Username cannot be more than 100 characters"]
    },
    email: {
      type: String,
      required: [true, "Email cannot be empty"],
      trim: true,
      lowercase: true,
      match: [emailRegex, "Email format is invalid"],
      unique: true
    },
    address: {
      street: { type: String, required: [true, "Street is required"], trim: true },
      suite: { type: String, required: [true, "Suite is required"], trim: true },
      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
        match: [cityRegex, "City can only contain alphabets and spaces"]
      },
      zipcode: {
        type: String,
        required: [true, "Zipcode is required"],
        trim: true,
        match: [zipRegex, "Zipcode must be in format 12345-1234"]
      },
      geo: {
        lat: { type: String, required: [true, "Latitude is required"], trim: true },
        lng: { type: String, required: [true, "Longitude is required"], trim: true }
      }
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
      match: [phoneRegex, "Phone must be in format 1-123-123-1234"]
    },
    website: {
      type: String,
      required: [true, "Website is required"],
      trim: true,
      match: [urlRegex, "Website must start with http:// or https://"]
    },
    company: {
      name: { type: String, required: [true, "Company name is required"], trim: true },
      catchPhrase: { type: String, required: [true, "Catch phrase is required"], trim: true },
      bs: { type: String, required: [true, "BS is required"], trim: true }
    }
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", UserSchema);
