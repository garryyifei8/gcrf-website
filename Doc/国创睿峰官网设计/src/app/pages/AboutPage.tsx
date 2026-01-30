import { PageHero } from '@/app/components/PageHero';
import { SectionHeader } from '@/app/components/SectionHeader';
import { Button } from '@/app/components/Button';
import {
  Target,
  Eye,
  Award,
  Users,
  TrendingUp,
  Heart,
  Mail,
  Phone,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';

interface AboutPageProps {
  lang?: 'zh' | 'en';
}

export function AboutPage({ lang = 'zh' }: AboutPageProps) {
  const content = {
    zh: {
      hero: {
        badge: '关于我们',
        title: '深圳国创睿峰科技有限公司',
        description: '专注数字视觉全场景解决方案的国家高新技术企业',
      },
      intro: {
        badge: '公司简介',
        title: '10年深耕，专业可信赖',
        description:
          '深圳国创睿峰科技有限公司成立于2014年，是一家专注于数字展馆、数字教育、数字平台及AI应用的高新技术企业。我们拥有一支经验丰富的技术团队，累计服务客户200+，完成项目500+，获得多项行业奖项和专利技术。',
      },
      mission: {
        items: [
          {
            icon: <Target size={32} />,
            title: '我们的使命',
            desc: '用数字技术赋能各行各业，让数字化转型触手可及',
          },
          {
            icon: <Eye size={32} />,
            title: '我们的愿景',
            desc: '成为中国领先的数字视觉全场景解决方案提供商',
          },
          {
            icon: <Heart size={32} />,
            title: '我们的价值观',
            desc: '创新、专业、务实、共赢',
          },
        ],
      },
      stats: [
        { value: '10+', label: '年行业经验' },
        { value: '200+', label: '服务客户' },
        { value: '500+', label: '完成项目' },
        { value: '50+', label: '团队成员' },
        { value: '30+', label: '专利技术' },
        { value: '98%', label: '客户满意度' },
      ],
      strengths: {
        badge: '核心优势',
        title: '为什么选择我们',
        items: [
          {
            icon: <Users size={28} />,
            title: '专业团队',
            desc: '拥有设计、开发、项目管理等多领域专业人才',
          },
          {
            icon: <Award size={28} />,
            title: '资质齐全',
            desc: '国家高新技术企业、软件企业、多项专利和软著',
          },
          {
            icon: <TrendingUp size={28} />,
            title: '行业经验',
            desc: '10年行业深耕，积累了丰富的项目经验',
          },
          {
            icon: <Heart size={28} />,
            title: '服务至上',
            desc: '7x24小时售后服务，快速响应客户需求',
          },
        ],
      },
      contact: {
        badge: '联系我们',
        title: '期待与您合作',
        description: '如有任何问题或合作意向，欢迎随时联系我们',
        info: [
          {
            icon: <Mail size={24} />,
            label: '邮箱',
            value: 'contact@gcrf.tech',
            link: 'mailto:contact@gcrf.tech',
          },
          {
            icon: <Phone size={24} />,
            label: '电话',
            value: '+86 755 1234 5678',
            link: 'tel:+8675512345678',
          },
          {
            icon: <MapPin size={24} />,
            label: '地址',
            value: '广东省深圳市南山区科技园',
            link: null,
          },
        ],
      },
    },
    en: {
      hero: {
        badge: 'About Us',
        title: 'GCRF Technology Co., Ltd.',
        description: 'National high-tech enterprise focusing on digital visual full-scene solutions',
      },
      intro: {
        badge: 'Company Profile',
        title: '10 Years of Expertise, Trustworthy',
        description:
          'Founded in 2014, GCRF Technology is a high-tech enterprise focusing on digital exhibition halls, digital education, digital platforms and AI applications. We have an experienced technical team, serving 200+ clients and completing 500+ projects, winning multiple industry awards and patents.',
      },
      mission: {
        items: [
          {
            icon: <Target size={32} />,
            title: 'Our Mission',
            desc: 'Empower all industries with digital technology',
          },
          {
            icon: <Eye size={32} />,
            title: 'Our Vision',
            desc: 'Become a leading digital visual solution provider in China',
          },
          {
            icon: <Heart size={32} />,
            title: 'Our Values',
            desc: 'Innovation, Professionalism, Pragmatism, Win-Win',
          },
        ],
      },
      stats: [
        { value: '10+', label: 'Years Experience' },
        { value: '200+', label: 'Clients Served' },
        { value: '500+', label: 'Projects Completed' },
        { value: '50+', label: 'Team Members' },
        { value: '30+', label: 'Patents' },
        { value: '98%', label: 'Satisfaction' },
      ],
      strengths: {
        badge: 'Our Strengths',
        title: 'Why Choose Us',
        items: [
          {
            icon: <Users size={28} />,
            title: 'Professional Team',
            desc: 'Multi-domain talents in design, development, and project management',
          },
          {
            icon: <Award size={28} />,
            title: 'Full Qualifications',
            desc: 'National high-tech enterprise with multiple patents',
          },
          {
            icon: <TrendingUp size={28} />,
            title: 'Industry Experience',
            desc: '10 years of industry experience and rich project portfolio',
          },
          {
            icon: <Heart size={28} />,
            title: 'Service First',
            desc: '7x24 after-sales service, quick response to needs',
          },
        ],
      },
      contact: {
        badge: 'Contact Us',
        title: 'Looking Forward to Cooperation',
        description: 'Feel free to contact us for any questions or cooperation',
        info: [
          {
            icon: <Mail size={24} />,
            label: 'Email',
            value: 'contact@gcrf.tech',
            link: 'mailto:contact@gcrf.tech',
          },
          {
            icon: <Phone size={24} />,
            label: 'Phone',
            value: '+86 755 1234 5678',
            link: 'tel:+8675512345678',
          },
          {
            icon: <MapPin size={24} />,
            label: 'Address',
            value: 'Science Park, Nanshan District, Shenzhen',
            link: null,
          },
        ],
      },
    },
  };

  const data = content[lang];

  return (
    <div className="bg-white">
      <PageHero
        badge={data.hero.badge}
        title={data.hero.title}
        description={data.hero.description}
      />

      {/* Company Intro Section */}
      <section className="section-py relative bg-white">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.intro.badge}
            title={data.intro.title}
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-xl text-[var(--text-secondary)] leading-relaxed text-center">
              {data.intro.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {data.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-black gradient-text mb-3">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--text-muted)] font-semibold uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-py relative bg-white overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="shape-blob shape-blob-purple"
            style={{
              width: '500px',
              height: '500px',
              top: '30%',
              left: '-10%',
            }}
            animate={{
              y: [0, 30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.mission.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-colored group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <div className="text-white">{item.icon}</div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                  {item.title}
                </h3>
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.strengths.badge}
            title={data.strengths.title}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.strengths.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-white border border-[var(--border-light)] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="mb-5">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-secondary shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <div className="text-white">{item.icon}</div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-py relative bg-white overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="shape-blob shape-blob-pink"
            style={{
              width: '600px',
              height: '600px',
              bottom: '-20%',
              right: '-15%',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, -30, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.contact.badge}
            title={data.contact.title}
            description={data.contact.description}
          />

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {data.contact.info.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {item.link ? (
                    <a
                      href={item.link}
                      className="block p-6 rounded-xl bg-white border border-[var(--border-light)] hover:shadow-xl hover:border-[var(--color-primary)] transition-all duration-300 group h-full"
                    >
                      <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <div className="text-white">{item.icon}</div>
                        </div>
                        <div>
                          <div className="text-sm text-[var(--text-muted)] font-semibold uppercase tracking-wide mb-1">
                            {item.label}
                          </div>
                          <div className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors duration-300">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="p-6 rounded-xl bg-white border border-[var(--border-light)] h-full">
                      <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
                          <div className="text-white">{item.icon}</div>
                        </div>
                        <div>
                          <div className="text-sm text-[var(--text-muted)] font-semibold uppercase tracking-wide mb-1">
                            {item.label}
                          </div>
                          <div className="text-base font-semibold text-[var(--text-primary)]">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Button
                variant="primary"
                size="lg"
                icon={<Send size={20} />}
              >
                {lang === 'zh' ? '发送邮��咨询' : 'Send Email Inquiry'}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
