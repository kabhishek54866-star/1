import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true, enum: ['Frontend', 'Backend', 'Database', 'Tools & Platforms'] },
  proficiency: { type: Number, min: 0, max: 100, default: 70 },
  icon: String
});

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
