import { motion } from 'framer-motion';
import { SKILLS } from '../../data/skills';

const colorMap: Record<string, string> = {
  green: 'badge-green',
  cyan: 'badge-cyan',
  pink: 'badge-pink',
};

export default function SkillsGrid() {
  return (
    <section className="section-block" style={{ background: 'var(--bg-surface)' }}>
      <div className="container-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-mono text-sm mb-3" style={{ color: 'var(--neon-cyan)' }}>
            // TECH ARSENAL
          </p>
          <h2 className="font-orb text-3xl md:text-4xl font-bold gradient-text mb-4">
            43+ Technologies
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            From frontend artistry to AI pipelines — the full spectrum of modern engineering.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3 justify-center">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.02 }}
              whileHover={{ scale: 1.1, y: -3 }}
              className={`badge ${colorMap[skill.color]} cursor-default`}
              style={{ transition: 'all 0.2s ease' }}
            >
              {skill.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
