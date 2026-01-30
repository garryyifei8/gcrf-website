import { PageHero } from '@/app/components/PageHero';
import { SectionHeader } from '@/app/components/SectionHeader';
import { FeatureCard } from '@/app/components/FeatureCard';
import { CaseCard } from '@/app/components/CaseCard';
import { Button } from '@/app/components/Button';
import {
  BookOpen,
  Laptop,
  Brain,
  Users,
  Video,
  Award,
  Zap,
  Target,
  Microscope,
  Globe,
  Gamepad2,
  ChartBar,
  Play,
  CheckCircle,
} from 'lucide-react';
import { motion } from 'motion/react';

interface EducationPageProps {
  lang?: 'zh' | 'en';
}

export function EducationPage({ lang = 'zh' }: EducationPageProps) {
  const content = {
    zh: {
      hero: {
        badge: '数字教育',
        title: '创新数字教育解决方案',
        description: '融合AR/VR技术、智能教学平台，打造沉浸式互动学习体验',
      },
      products: {
        badge: '核心产品',
        title: '全方位教育产品矩阵',
        description: '从K12到高等教育，从课堂教学到实验实训',
        items: [
          {
            icon: <BookOpen size={28} />,
            title: 'AR互动教材',
            description: '将传统教材升级为AR互动内容，让知识"活起来"，提升学习兴趣和效果',
            gradient: 'primary' as const,
          },
          {
            icon: <Laptop size={28} />,
            title: 'K12教育平台',
            description: '集备课、授课、作业、考试于一体的智慧教育云平台',
            gradient: 'secondary' as const,
          },
          {
            icon: <Microscope size={28} />,
            title: 'VR虚拟实验室',
            description: '化学、物理、生物等学科的虚拟仿真实验，安全高效可重复',
            gradient: 'success' as const,
          },
          {
            icon: <Brain size={28} />,
            title: 'AI智能学习',
            description: '个性化学习推荐、智能答疑、学情分析等AI教育应用',
            gradient: 'warm' as const,
          },
          {
            icon: <Video size={28} />,
            title: '互动直播课堂',
            description: '支持大规模在线教学，实时互动答题、白板协作',
            gradient: 'primary' as const,
          },
          {
            icon: <Gamepad2 size={28} />,
            title: '教育游戏化',
            description: '通过游戏化设计提升学习动力，寓教于乐',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: '产品优势',
        title: '为什么选择我们的教育产品',
        items: [
          {
            icon: <Zap size={28} />,
            title: '技术领先',
            description: 'AR/VR/AI技术深度融合，打造沉浸式学习体验',
          },
          {
            icon: <Users size={28} />,
            title: '易用性强',
            description: '简洁直观的界面设计，师生快速上手',
          },
          {
            icon: <Target size={28} />,
            title: '内容丰富',
            description: '覆盖全学科全学段，内容持续更新',
          },
          {
            icon: <ChartBar size={28} />,
            title: '数据驱动',
            description: '学习数据分析，精准把握学情',
          },
        ],
      },
      cases: {
        badge: '成功案例',
        title: '服务全国上千所学校',
        description: '我们的数字教育产品已在全国多所学校落地应用',
        items: [
          {
            tag: 'AR教材',
            title: '小学科学AR教材',
            description: '为某省小学定制开发的AR科学教材系统',
          },
          {
            tag: 'K12平台',
            title: '某市智慧教育云平台',
            description: '覆盖全市200+所学校的教育信息化平台',
          },
          {
            tag: 'VR实验室',
            title: '高中化学VR实验室',
            description: '安全高效的虚拟化学实验教学系统',
          },
          {
            tag: 'AI应用',
            title: 'AI智能作业批改',
            description: '基于OCR和NLP的智能作业批改系统',
          },
        ],
      },
      benefits: [
        '提升学习兴趣和参与度',
        '降低实验教学成本和风险',
        '实现个性化因材施教',
        '提高教学管理效率',
      ],
    },
    en: {
      hero: {
        badge: 'Digital Education',
        title: 'Innovative Digital Education Solutions',
        description: 'Integrating AR/VR technology and intelligent teaching platforms to create immersive interactive learning experiences',
      },
      products: {
        badge: 'Core Products',
        title: 'Comprehensive Education Product Matrix',
        description: 'From K12 to higher education, from classroom teaching to practical training',
        items: [
          {
            icon: <BookOpen size={28} />,
            title: 'AR Interactive Textbooks',
            description: 'Upgrade traditional textbooks to AR interactive content',
            gradient: 'primary' as const,
          },
          {
            icon: <Laptop size={28} />,
            title: 'K12 Education Platform',
            description: 'Smart education cloud platform integrating preparation, teaching, homework, and exams',
            gradient: 'secondary' as const,
          },
          {
            icon: <Microscope size={28} />,
            title: 'VR Virtual Laboratory',
            description: 'Virtual simulation experiments for chemistry, physics, biology',
            gradient: 'success' as const,
          },
          {
            icon: <Brain size={28} />,
            title: 'AI Smart Learning',
            description: 'Personalized learning recommendations, intelligent Q&A, learning analysis',
            gradient: 'warm' as const,
          },
          {
            icon: <Video size={28} />,
            title: 'Interactive Live Classroom',
            description: 'Support large-scale online teaching with real-time interaction',
            gradient: 'primary' as const,
          },
          {
            icon: <Gamepad2 size={28} />,
            title: 'Educational Gamification',
            description: 'Boost learning motivation through gamification design',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: 'Product Advantages',
        title: 'Why Choose Our Education Products',
        items: [
          {
            icon: <Zap size={28} />,
            title: 'Leading Technology',
            description: 'Deep integration of AR/VR/AI technology',
          },
          {
            icon: <Users size={28} />,
            title: 'Easy to Use',
            description: 'Simple and intuitive interface design',
          },
          {
            icon: <Target size={28} />,
            title: 'Rich Content',
            description: 'Covers all subjects and grades',
          },
          {
            icon: <ChartBar size={28} />,
            title: 'Data-Driven',
            description: 'Learning data analysis for precise insights',
          },
        ],
      },
      cases: {
        badge: 'Success Stories',
        title: 'Serving Thousands of Schools Nationwide',
        description: 'Our digital education products are deployed in schools across the country',
        items: [
          {
            tag: 'AR Textbooks',
            title: 'Primary Science AR Textbooks',
            description: 'Customized AR science textbook system',
          },
          {
            tag: 'K12 Platform',
            title: 'City Smart Education Platform',
            description: 'Education platform covering 200+ schools',
          },
          {
            tag: 'VR Lab',
            title: 'High School Chemistry VR Lab',
            description: 'Safe and efficient virtual chemistry lab',
          },
          {
            tag: 'AI Application',
            title: 'AI Smart Homework Grading',
            description: 'Intelligent homework grading system',
          },
        ],
      },
      benefits: [
        'Enhance learning interest and engagement',
        'Reduce experimental teaching costs and risks',
        'Achieve personalized teaching',
        'Improve teaching management efficiency',
      ],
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

      {/* Products Section */}
      <section className="section-py relative bg-white">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.products.badge}
            title={data.products.title}
            description={data.products.description}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {data.products.items.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 0.1}
                gradient={item.gradient}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.features.badge}
            title={data.features.title}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.features.items.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-py relative bg-white overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="shape-blob shape-blob-purple"
            style={{
              width: '400px',
              height: '400px',
              top: '20%',
              right: '-10%',
            }}
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto">
            <SectionHeader
              badge={lang === 'zh' ? '核心价值' : 'Core Value'}
              title={lang === 'zh' ? '数字教育带来的改变' : 'Changes Brought by Digital Education'}
              description={lang === 'zh' ? '用科技赋能教育，让学习更高效更有趣' : 'Empower education with technology, make learning more efficient and interesting'}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 rounded-xl bg-white border border-[var(--border-light)] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-success flex items-center justify-center">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-[var(--text-primary)]">{benefit}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Button
                variant="primary"
                size="lg"
                icon={<Play size={20} />}
              >
                {lang === 'zh' ? '预约产品演示' : 'Schedule Demo'}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.cases.badge}
            title={data.cases.title}
            description={data.cases.description}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.cases.items.map((item, index) => (
              <CaseCard
                key={index}
                tag={item.tag}
                title={item.title}
                description={item.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
