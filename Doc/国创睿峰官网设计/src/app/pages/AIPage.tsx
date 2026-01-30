import { PageHero } from '@/app/components/PageHero';
import { SectionHeader } from '@/app/components/SectionHeader';
import { FeatureCard } from '@/app/components/FeatureCard';
import { CaseCard } from '@/app/components/CaseCard';
import { Button } from '@/app/components/Button';
import {
  Bot,
  Sparkles,
  MessageSquare,
  Image,
  FileText,
  Video,
  Mic,
  Eye,
  Brain,
  Zap,
  Target,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';

interface AIPageProps {
  lang?: 'zh' | 'en';
}

export function AIPage({ lang = 'zh' }: AIPageProps) {
  const content = {
    zh: {
      hero: {
        badge: 'AI应用',
        title: '前沿人工智能应用',
        description: '数字人、AIGC、智能终端，将AI技术融入各类应用场景',
      },
      products: {
        badge: '核心产品',
        title: 'AI技术产品矩阵',
        description: '从数字人交互到内容生成，从语音识别到图像理解',
        items: [
          {
            icon: <Bot size={28} />,
            title: '数字人交互系统',
            description: '基于大语言模型的智能数字人，支持多模态交互、情感识别、个性化对话',
            gradient: 'primary' as const,
          },
          {
            icon: <Sparkles size={28} />,
            title: 'AIGC内容生成',
            description: '文本生成、图像生成、视频生成等AI内容创作工具，提升内容生产效率',
            gradient: 'secondary' as const,
          },
          {
            icon: <MessageSquare size={28} />,
            title: '智能客服机器人',
            description: '7x24小时在线客服，智能问答、工单处理、情绪安抚',
            gradient: 'success' as const,
          },
          {
            icon: <Eye size={28} />,
            title: '计算机视觉应用',
            description: '人脸识别、物体检测、OCR识别、视频分析等视觉AI应用',
            gradient: 'warm' as const,
          },
          {
            icon: <Mic size={28} />,
            title: '语音AI助手',
            description: '语音识别、语音合成、声纹识别，打造自然的语音交互体验',
            gradient: 'primary' as const,
          },
          {
            icon: <Brain size={28} />,
            title: '智能推荐引擎',
            description: '基于深度学习的个性化推荐系统，提升用户体验和转化率',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: 'AI能力',
        title: '领先的AI技术能力',
        items: [
          {
            icon: <Zap size={28} />,
            title: '快速响应',
            description: '毫秒级响应速度，流畅的交互体验',
          },
          {
            icon: <Target size={28} />,
            title: '高准确率',
            description: '算法持续优化，识别准确率超95%',
          },
          {
            icon: <Layers size={28} />,
            title: '多模态融合',
            description: '文本、语音、视觉多模态协同',
          },
          {
            icon: <Brain size={28} />,
            title: '持续学习',
            description: '模型持续训练优化，越用越智能',
          },
        ],
      },
      useCases: {
        badge: '应用场景',
        title: 'AI赋能各行各业',
        description: '我们的AI技术已在多个行业落地应用',
        items: [
          {
            tag: '数字人',
            title: '博物馆虚拟讲解员',
            description: '24小时在线的AI数字人讲解服务',
          },
          {
            tag: 'AIGC',
            title: '营销内容自动生成',
            description: '一键生成海报、文案、短视频',
          },
          {
            tag: '智能客服',
            title: '电商智能客服系统',
            description: '日均处理10万+咨询，满意度95%+',
          },
          {
            tag: '计算机视觉',
            title: '智慧园区人脸通行',
            description: '无感通行，提升安全和便利性',
          },
        ],
      },
      advantages: [
        {
          title: '技术领先',
          desc: '采用最新的大语言模型和生成式AI技术',
        },
        {
          title: '场景丰富',
          desc: '覆盖客服、营销、教育、娱乐等多个场景',
        },
        {
          title: '定制化',
          desc: '根据业务需求定制训练专属AI模型',
        },
        {
          title: '安全合规',
          desc: '数据加密存储，符合隐私保护法规',
        },
      ],
    },
    en: {
      hero: {
        badge: 'AI Applications',
        title: 'Cutting-Edge AI Applications',
        description: 'Digital humans, AIGC, intelligent terminals, integrating AI into various scenarios',
      },
      products: {
        badge: 'Core Products',
        title: 'AI Technology Product Matrix',
        description: 'From digital human interaction to content generation, from speech recognition to image understanding',
        items: [
          {
            icon: <Bot size={28} />,
            title: 'Digital Human System',
            description: 'Intelligent digital humans based on large language models',
            gradient: 'primary' as const,
          },
          {
            icon: <Sparkles size={28} />,
            title: 'AIGC Content Generation',
            description: 'Text, image, video generation AI content creation tools',
            gradient: 'secondary' as const,
          },
          {
            icon: <MessageSquare size={28} />,
            title: 'Smart Customer Service',
            description: '7x24 online customer service with intelligent Q&A',
            gradient: 'success' as const,
          },
          {
            icon: <Eye size={28} />,
            title: 'Computer Vision',
            description: 'Face recognition, object detection, OCR, video analysis',
            gradient: 'warm' as const,
          },
          {
            icon: <Mic size={28} />,
            title: 'Voice AI Assistant',
            description: 'Speech recognition, synthesis, voiceprint identification',
            gradient: 'primary' as const,
          },
          {
            icon: <Brain size={28} />,
            title: 'Smart Recommendation',
            description: 'Personalized recommendation system based on deep learning',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: 'AI Capabilities',
        title: 'Leading AI Technology Capabilities',
        items: [
          {
            icon: <Zap size={28} />,
            title: 'Fast Response',
            description: 'Millisecond-level response time',
          },
          {
            icon: <Target size={28} />,
            title: 'High Accuracy',
            description: 'Recognition accuracy over 95%',
          },
          {
            icon: <Layers size={28} />,
            title: 'Multimodal Fusion',
            description: 'Text, voice, vision collaboration',
          },
          {
            icon: <Brain size={28} />,
            title: 'Continuous Learning',
            description: 'Model continuously optimized',
          },
        ],
      },
      useCases: {
        badge: 'Use Cases',
        title: 'AI Empowering All Industries',
        description: 'Our AI technology is applied in multiple industries',
        items: [
          {
            tag: 'Digital Human',
            title: 'Museum Virtual Guide',
            description: '24/7 online AI digital human guide service',
          },
          {
            tag: 'AIGC',
            title: 'Marketing Content Auto-Gen',
            description: 'One-click generation of posters, copy, videos',
          },
          {
            tag: 'Smart Service',
            title: 'E-commerce AI Customer Service',
            description: 'Processing 100,000+ inquiries daily',
          },
          {
            tag: 'Computer Vision',
            title: 'Smart Park Face Access',
            description: 'Contactless access with enhanced security',
          },
        ],
      },
      advantages: [
        {
          title: 'Leading Technology',
          desc: 'Latest LLM and generative AI technology',
        },
        {
          title: 'Rich Scenarios',
          desc: 'Covering customer service, marketing, education',
        },
        {
          title: 'Customizable',
          desc: 'Custom training of exclusive AI models',
        },
        {
          title: 'Secure & Compliant',
          desc: 'Data encryption and privacy protection',
        },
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
                gradient="warm"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="section-py relative bg-white overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="shape-blob shape-blob-pink"
            style={{
              width: '600px',
              height: '600px',
              bottom: '-20%',
              left: '-15%',
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="shape-blob shape-blob-yellow"
            style={{
              width: '400px',
              height: '400px',
              top: '10%',
              right: '5%',
            }}
            animate={{
              y: [0, 20, 0],
              x: [0, -15, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <SectionHeader
            badge={lang === 'zh' ? '核心优势' : 'Our Advantages'}
            title={lang === 'zh' ? '为什么选择我们的AI产品' : 'Why Choose Our AI Products'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {data.advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <div className="relative p-8 rounded-2xl bg-white border border-[var(--border-light)] hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                        {advantage.title}
                      </h4>
                      <p className="text-[var(--text-secondary)] leading-relaxed">
                        {advantage.desc}
                      </p>
                    </div>
                  </div>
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
              icon={<ArrowRight size={20} />}
            >
              {lang === 'zh' ? '体验AI产品' : 'Try AI Products'}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.useCases.badge}
            title={data.useCases.title}
            description={data.useCases.description}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.useCases.items.map((item, index) => (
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
