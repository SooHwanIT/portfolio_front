import { motion } from 'framer-motion';
import { profile } from '../data/data';

export function Footer() {
  return (
    <footer
      className="py-16 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <p
            className="font-mono text-sm font-bold tracking-widest mb-1"
            style={{ color: '#00e5ff' }}
          >
            CHOI SUHWAN
          </p>
          <p className="text-xs text-white/25">
            사용자 경험을 개선하고, 지식을 나누며 함께 성장하는 개발자
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-6"
        >
          <a
            href={`mailto:${profile.email}`}
            data-cursor
            className="font-mono text-xs text-white/30 hover:text-accent-cyan transition-colors"
          >
            {profile.email}
          </a>
          <span className="text-white/10">·</span>
          <p className="font-mono text-xs text-white/20">
            © 2026 Choi Suhwan
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
