import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  bullets: [String],
  tags: [String],
  link: String,
  github: String,
  featured: { type: Boolean, default: false }
});

const Project = mongoose.model('Project', projectSchema);
export default Project;
