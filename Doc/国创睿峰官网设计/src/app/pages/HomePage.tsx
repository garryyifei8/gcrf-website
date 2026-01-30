import { HeroCarousel } from '@/app/components/HeroCarousel';
import { SectionHeader } from '@/app/components/SectionHeader';
import { FeatureCard } from '@/app/components/FeatureCard';
import { CaseCard } from '@/app/components/CaseCard';
import { StatsSection } from '@/app/components/StatsSection';
import { TestimonialSection } from '@/app/components/TestimonialSection';
import { CTASection } from '@/app/components/CTASection';
import { Monitor, GraduationCap, Database, Cpu, Sparkles, Users, TrendingUp, Award } from 'lucide-react';

interface HomePageProps {
  lang?: 'zh' | 'en';
}

export function HomePage({ lang = 'zh' }: HomePageProps) {
  const content = {
    zh: {
      heroSlides: [
        {
          badge: '深圳国创睿峰科技有限公司',
          title: '数字视觉全场景专家',
          description: '专注于数字展馆、数字教育、数字平台及AI应用的全方位解决方案，为客户提供创新的数字化体验，引领行业数字化转型新方向',
          primaryButton: {
            text: '开始咨询',
            onClick: () => console.log('Contact clicked'),
          },
          secondaryButton: {
            text: '观看演示',
            onClick: () => console.log('Demo clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-purple-50 to-blue-50',
        },
        {
          badge: '数字展馆解决方案',
          title: '打造沉浸式数字展馆体验',
          description: '从策划设计到内容制作，从系统集成到运维服务,提供全流程数字展馆解决方案。AR/VR互动、全息投影、多媒体展项，让展馆"活"起来',
          primaryButton: {
            text: '了解详情',
            onClick: () => window.location.href = '/digital-hall',
          },
          secondaryButton: {
            text: '查看案例',
            onClick: () => console.log('Cases clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-pink-50 to-orange-50',
        },
        {
          badge: 'AI数字人技术',
          title: '智能数字人交互系统',
          description: '基于大语言模型的AI数字人，支持多模态交互、情感识别、个性化对话。24小时在线服务，应用于展馆讲解、客户服务、教育培训等多个场景',
          primaryButton: {
            text: '体验Demo',
            onClick: () => window.location.href = '/ai',
          },
          secondaryButton: {
            text: '技术介绍',
            onClick: () => console.log('Tech clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-cyan-50 to-purple-50',
        },
      ],
      business: {
        badge: '核心业务',
        title: '全场景数字化解决方案',
        description: '为政府、企业、教育机构提供专业的数字化转型服务',
        items: [
          {
            icon: <Monitor size={28} />,
            title: '数字展馆',
            description: '从策划、内容制作到系统集成的全流程数字展馆解决方案，打造沉浸式参观体验',
            gradient: 'primary' as const,
          },
          {
            icon: <GraduationCap size={28} />,
            title: '数字教育',
            description: 'AR/VR互动教材、K12教育平台、VR虚拟实验室等创新教育产品',
            gradient: 'secondary' as const,
          },
          {
            icon: <Database size={28} />,
            title: '数字平台',
            description: '物联网控制平台、媒体资源管理平台、博物馆智能导览系统等专业平台',
            gradient: 'success' as const,
          },
          {
            icon: <Cpu size={28} />,
            title: 'AI应用',
            description: '数字人交互系统、AI内容生成平台、智能终端等前沿人工智能应用',
            gradient: 'warm' as const,
          },
        ],
      },
      features: {
        badge: '核心优势',
        title: '为什么选择我们',
        items: [
          {
            icon: <Sparkles size={28} />,
            title: '创新技术',
            description: '采用前沿技术方案，持续创新，保持行业领先地位',
          },
          {
            icon: <Users size={28} />,
            title: '专业团队',
            description: '经验丰富的技术和设计团队，提供全方位专业服务',
          },
          {
            icon: <TrendingUp size={28} />,
            title: '快速交付',
            description: '高效的项目管理流程，确保按时高质量交付',
          },
          {
            icon: <Award size={28} />,
            title: '品质保证',
            description: '严格的质量控制体系，确保每个项目精益求精',
          },
        ],
      },
      cases: {
        badge: '精选案例',
        title: '成功案例展示',
        description: '我们为众多政府机构、企业和教育单位提供了优质的数字化解决方案',
        items: [
          {
            tag: '数字展馆',
            title: '深圳科技馆互动展项',
            description: '打造融合AR/VR技术的沉浸式科技体验空间',
          },
          {
            tag: '数字教育',
            title: 'K12智慧课堂解决方案',
            description: '为中小学提供完整的数字化教学平台和AR教材系统',
          },
          {
            tag: '数字平台',
            title: '博物馆智能导览系统',
            description: '多语言智能导览与文物数字化管理一体化平台',
          },
          {
            tag: 'AI应用',
            title: '数字人客服系统',
            description: '基于大模型的智能数字人交互解决方案',
          },
        ],
      },
    },
    en: {
      heroSlides: [
        {
          badge: 'GCRF Technology Co., Ltd.',
          title: 'Digital Visual Full-Scene Expert',
          description: 'Focusing on comprehensive solutions for digital exhibition halls, digital education, digital platforms and AI applications, providing innovative digital experiences',
          primaryButton: {
            text: 'Get Started',
            onClick: () => console.log('Contact clicked'),
          },
          secondaryButton: {
            text: 'Watch Demo',
            onClick: () => console.log('Demo clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-purple-50 to-blue-50',
        },
        {
          badge: 'Digital Exhibition Hall',
          title: 'Create Immersive Digital Experience',
          description: 'From planning to content production, from system integration to operation services. AR/VR interaction, holographic projection, multimedia exhibits bring exhibitions to life',
          primaryButton: {
            text: 'Learn More',
            onClick: () => window.location.href = '/en/digital-hall',
          },
          secondaryButton: {
            text: 'View Cases',
            onClick: () => console.log('Cases clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-pink-50 to-orange-50',
        },
        {
          badge: 'AI Digital Human',
          title: 'Intelligent Digital Human System',
          description: 'AI digital humans based on large language models with multimodal interaction, emotion recognition, and personalized dialogue. 24/7 online service for exhibitions, customer service, and education',
          primaryButton: {
            text: 'Try Demo',
            onClick: () => window.location.href = '/en/ai',
          },
          secondaryButton: {
            text: 'Technology',
            onClick: () => console.log('Tech clicked'),
          },
          bgGradient: 'bg-gradient-to-br from-cyan-50 to-purple-50',
        },
      ],
      business: {
        badge: 'Core Business',
        title: 'Full-Scene Digital Solutions',
        description: 'Professional digital transformation services for government, enterprises and educational institutions',
        items: [
          {
            icon: <Monitor size={28} />,
            title: 'Digital Exhibition Hall',
            description: 'Full-process solutions from planning to system integration, creating immersive experiences',
            gradient: 'primary' as const,
          },
          {
            icon: <GraduationCap size={28} />,
            title: 'Digital Education',
            description: 'AR/VR interactive textbooks, K12 education platforms, and VR virtual laboratories',
            gradient: 'secondary' as const,
          },
          {
            icon: <Database size={28} />,
            title: 'Digital Platform',
            description: 'IoT control platform, media resource management, and intelligent guide systems',
            gradient: 'success' as const,
          },
          {
            icon: <Cpu size={28} />,
            title: 'AI Applications',
            description: 'Digital human interaction systems, AI content generation platforms, and smart terminals',
            gradient: 'warm' as const,
          },
        ],
      },
      features: {
        badge: 'Our Advantages',
        title: 'Why Choose Us',
        items: [
          {
            icon: <Sparkles size={28} />,
            title: 'Innovation',
            description: 'Cutting-edge technology solutions, continuous innovation',
          },
          {
            icon: <Users size={28} />,
            title: 'Expert Team',
            description: 'Experienced technical and design team providing professional services',
          },
          {
            icon: <TrendingUp size={28} />,
            title: 'Fast Delivery',
            description: 'Efficient project management ensuring timely delivery',
          },
          {
            icon: <Award size={28} />,
            title: 'Quality Assurance',
            description: 'Strict quality control ensuring excellence in every project',
          },
        ],
      },
      cases: {
        badge: 'Featured Cases',
        title: 'Success Stories',
        description: 'We have provided quality digital solutions for numerous clients',
        items: [
          {
            tag: 'Digital Hall',
            title: 'Shenzhen Science Museum',
            description: 'Creating immersive technology experience space with AR/VR',
          },
          {
            tag: 'Digital Education',
            title: 'K12 Smart Classroom',
            description: 'Complete digital teaching platform and AR textbooks for schools',
          },
          {
            tag: 'Digital Platform',
            title: 'Museum Guide System',
            description: 'Multilingual intelligent guidance and cultural relic management',
          },
          {
            tag: 'AI Application',
            title: 'Digital Human Service',
            description: 'Intelligent digital human interaction solution based on LLM',
          },
        ],
      },
    },
  };

  const data = content[lang];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroCarousel
        slides={data.heroSlides}
      />

      {/* Business Overview Section */}
      <section className="section-py relative bg-white">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.business.badge}
            title={data.business.title}
            description={data.business.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {data.business.items.map((item, index) => (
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

      {/* Featured Cases Section */}
      <section className="section-py relative bg-white">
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

      {/* CTA Section */}
      <CTASection lang={lang} />
    </div>
  );
}