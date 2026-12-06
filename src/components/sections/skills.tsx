'use client';

import { Bot, Cloud, Code2, Server } from 'lucide-react';
import { motion } from 'framer-motion';

import Tag from '@/components/data-display/tag';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import { fadeUp, fadeUpTransition, MOTION_STAGGER } from '@/lib/motion';
import { mergeClasses } from '@/lib/utils';

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    description:
      'Building responsive, accessible interfaces with modern frameworks and design systems.',
    icon: Code2,
    iconClassName: 'text-zinc-700 dark:text-zinc-300',
    iconBg: 'bg-zinc-500/10',
    tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Zustand', 'Radix UI', 'Tailwind CSS', 'React Flow'],
  },
  {
    title: 'AI Engineering',
    description:
      'Shipping LLM features that hold up in production, not just in a demo.',
    icon: Bot,
    iconClassName: 'text-zinc-700 dark:text-zinc-300',
    iconBg: 'bg-zinc-500/10',
    tags: ['OpenAI API', 'Gemini API', 'Vercel AI SDK', 'AI Agents', 'Structured Outputs (Zod)', 'Multimodal Input', 'Prompt Design'],
  },
  {
    title: 'Backend',
    description:
      'Architecting robust APIs and services that stay reliable as products grow.',
    icon: Server,
    iconClassName: 'text-zinc-600 dark:text-zinc-400',
    iconBg: 'bg-zinc-500/10',
    tags: ['Node.js', 'Express.js', 'Python', 'Django', 'PostgreSQL', 'Prisma', 'MongoDB', 'Redis / BullMQ', 'Socket.io'],
  },
  {
    title: 'DevOps & Tools',
    description:
      'Streamlining delivery workflows and shipping with solid engineering tooling.',
    icon: Cloud,
    iconClassName: 'text-zinc-500 dark:text-zinc-400',
    iconBg: 'bg-zinc-500/10',
    tags: ['Docker', 'AWS', 'Git', 'CI/CD', 'Vercel', 'Render', 'Claude Code', 'Cursor'],
  },
] as const;

const SkillsSection = () => {
  return (
    <Container id="skills" altSurface>
      <div className="mb-12 flex flex-col items-center gap-4 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={fadeUpTransition}
        >
          <Tag label="Skills" />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ ...fadeUpTransition, delay: 0.08 }}
        >
          <Typography variant="h2">Skills and technologies</Typography>
          <Typography className="mt-3 max-w-2xl text-gray-600">
            Capabilities I use day to day — focused on what I actually ship with.
          </Typography>
        </motion.div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{
                ...fadeUpTransition,
                delay: index * MOTION_STAGGER,
              }}
              className="flex h-full flex-col surface-neu p-6 transition-colors md:p-7"
            >
              <div
                className={mergeClasses(
                  'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
                  group.iconBg,
                  group.iconClassName
                )}
              >
                <Icon size={22} aria-hidden />
              </div>

              <h3 className="text-xl font-semibold text-gray-900">{group.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-xs text-gray-700 dark:bg-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </Container>
  );
};

export default SkillsSection;
