import { handleContact } from '../server/contact.js';

export default function contact(req, res) {
  return handleContact(req, res, process.env);
}
