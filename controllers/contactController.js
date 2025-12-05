const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
const { success } = require("../utils/response");
const { constants } = require("../constants");



//@desc Get all contacts
//@route GET /api/contacts
//@access public
const getAllContact = asyncHandler(async (req, res, err) => {
  const contacts = await Contact.findAll();
  return success(res, constants.SUCCESS_CONTACT_FETCHED, contacts, 200);
});

//@desc Get a contact
//@route GET /api/contacts/:id
//@access public
const getContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByPk(req.params.id);

  if (!contact) {
    res.status(constants.NOT_FOUND);
    throw new Error(constants.ERROR_CONTACT_NOT_FOUND);
  }

  return success(res, "Contact fetched successfully", contact);
});

//@desc Create a new contact
//@route POST /api/contacts
//@access public
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    res.status(400);
    throw new Error(constants.VALIDATION_MANDATORY_FIELDS);
  }

  const contact = await Contact.create({ name, email, phone });

  return success(res, "Contact created successfully", contact, 201);
});

//@desc Update a contact
//@route PUT /api/contacts/:id
//@access public
const updateContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  
  const contact = await Contact.findByPk(req.params.id);

  if (!contact) {
    res.status(constants.NOT_FOUND);
    throw new Error(constants.ERROR_CONTACT_NOT_FOUND);
  }

  await contact.update({
    name: name ?? contact.name,
    email: email ?? contact.email,
    phone: phone ?? contact.phone,
  });

  return success(res, "Contact updated successfully", contact);
});

//@desc Delete a contact
//@route DELETE /api/contacts/:id
//@access public
const deleteContact = asyncHandler(async (req, res) => {
  res.status(201).json({ message: "Delete a contact" });
});

module.exports = {
  getContact,
  createContact,
  updateContact,
  getAllContact,
  deleteContact,
};
