import { PageHero } from '@/app/components/PageHero';
import { SectionHeader } from '@/app/components/SectionHeader';
import { FeatureCard } from '@/app/components/FeatureCard';
import { CaseCard } from '@/app/components/CaseCard';
import {
  Wifi,
  Database,
  Smartphone,
  Cloud,
  Shield,
  Zap,
  BarChart3,
  Settings,
  Globe,
  Server,
  Layers,
  Lock,
  Activity,
  Users,
  FileText,
  Video,
} from 'lucide-react';
import { motion } from 'motion/react';

interface PlatformPageProps {
  lang?: 'zh' | 'en';
}

export function PlatformPage({ lang = 'zh' }: PlatformPageProps) {
  const content = {
    zh: {
      hero: {
        badge: '数字平台',
        title: '专业数字平台解决方案',
        description: '物联网控制、媒资管理、智能导览，为各行业提供定制化平台服务',
      },
      platforms: {
        badge: '平台产品',
        title: '多场景平台解决方案',
        description: '从物联网到媒资管理，从智能导览到数据分析',
        items: [
          {
            icon: <Wifi size={28} />,
            title: '物联网控制平台',
            description: '集中管理和控制展馆内的灯光、音响、投影、LED等设备，实现一键控制和场景联动',
            gradient: 'primary' as const,
          },
          {
            icon: <Database size={28} />,
            title: '媒体资源管理平台',
            description: '集中存储、管理、分发各类多媒体内容，支持版本控制和权限管理',
            gradient: 'secondary' as const,
          },
          {
            icon: <Smartphone size={28} />,
            title: '智能导览系统',
            description: '基于位置的智能导览服务，支持多语言、AR导览、语音讲解等功能',
            gradient: 'success' as const,
          },
          {
            icon: <BarChart3 size={28} />,
            title: '数据分析平台',
            description: '实时监控运营数据，生成可视化报表，为决策提供数据支持',
            gradient: 'warm' as const,
          },
          {
            icon: <Cloud size={28} />,
            title: '云服务平台',
            description: '提供弹性计算、存储、CDN等云服务，支持高并发和大规模访问',
            gradient: 'primary' as const,
          },
          {
            icon: <Video size={28} />,
            title: '直播推流平台',
            description: '支持多路视频采集、编码、推流、分发，满足大型活动直播需求',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: '平台特性',
        title: '企业级平台能力',
        items: [
          {
            icon: <Shield size={28} />,
            title: '安全可靠',
            description: '多层安全防护，数据加密传输和存储',
          },
          {
            icon: <Zap size={28} />,
            title: '高性能',
            description: '支持高并发访问，响应速度快',
          },
          {
            icon: <Layers size={28} />,
            title: '模块化',
            description: '松耦合架构，灵活组合和扩展',
          },
          {
            icon: <Settings size={28} />,
            title: '易维护',
            description: '完善的监控告警，便捷的运维管理',
          },
          {
            icon: <Lock size={28} />,
            title: '权限管控',
            description: '细粒度的权限控制和审计日志',
          },
          {
            icon: <Activity size={28} />,
            title: '实时监控',
            description: '设备状态实时监控，异常及时告警',
          },
          {
            icon: <Users size={28} />,
            title: '多租户',
            description: '支持多组织多用户，数据隔离',
          },
          {
            icon: <FileText size={28} />,
            title: '丰富API',
            description: 'RESTful API，方便第三方集成',
          },
        ],
      },
      cases: {
        badge: '应用案例',
        title: '服务多个行业客户',
        description: '我们的平台产品已在博物馆、展馆、园区等场景广泛应用',
        items: [
          {
            tag: '物联网平台',
            title: '某科技馆设备控制平台',
            description: '统一管理200+展项设备，实现智能调度',
          },
          {
            tag: '媒资平台',
            title: '省级媒资管理系统',
            description: '管理10万+媒体文件，支持多格式转码',
          },
          {
            tag: '导览系统',
            title: '故宫博物院智能导览',
            description: '支持50万+日活用户的导览服务',
          },
          {
            tag: '数据平台',
            title: '园区运营数据分析',
            description: '实时监控园区运营数据，辅助决策',
          },
        ],
      },
      techStack: {
        badge: '技术架构',
        title: '先进的技术栈',
        items: [
          { name: '微服务架构', desc: 'Spring Cloud / Node.js' },
          { name: '云原生', desc: 'Docker / Kubernetes' },
          { name: '消息队列', desc: 'Kafka / RabbitMQ' },
          { name: '数据库', desc: 'MySQL / MongoDB / Redis' },
          { name: '搜索引擎', desc: 'Elasticsearch' },
          { name: '监控运维', desc: 'Prometheus / Grafana' },
        ],
      },
    },
    en: {
      hero: {
        badge: 'Digital Platform',
        title: 'Professional Digital Platform Solutions',
        description: 'IoT control, media asset management, intelligent guide systems, customized platform services for various industries',
      },
      platforms: {
        badge: 'Platform Products',
        title: 'Multi-Scene Platform Solutions',
        description: 'From IoT to media asset management, from intelligent guidance to data analysis',
        items: [
          {
            icon: <Wifi size={28} />,
            title: 'IoT Control Platform',
            description: 'Centralized management and control of lighting, audio, projection, LED and other equipment',
            gradient: 'primary' as const,
          },
          {
            icon: <Database size={28} />,
            title: 'Media Asset Management',
            description: 'Centralized storage, management, and distribution of various multimedia content',
            gradient: 'secondary' as const,
          },
          {
            icon: <Smartphone size={28} />,
            title: 'Smart Guide System',
            description: 'Location-based intelligent guide service with multi-language, AR guide, voice explanation',
            gradient: 'success' as const,
          },
          {
            icon: <BarChart3 size={28} />,
            title: 'Data Analytics Platform',
            description: 'Real-time monitoring of operational data, generating visual reports',
            gradient: 'warm' as const,
          },
          {
            icon: <Cloud size={28} />,
            title: 'Cloud Service Platform',
            description: 'Provide elastic computing, storage, CDN and other cloud services',
            gradient: 'primary' as const,
          },
          {
            icon: <Video size={28} />,
            title: 'Live Streaming Platform',
            description: 'Support multi-channel video capture, encoding, streaming, and distribution',
            gradient: 'secondary' as const,
          },
        ],
      },
      features: {
        badge: 'Platform Features',
        title: 'Enterprise-Grade Platform Capabilities',
        items: [
          {
            icon: <Shield size={28} />,
            title: 'Secure & Reliable',
            description: 'Multi-layer security protection',
          },
          {
            icon: <Zap size={28} />,
            title: 'High Performance',
            description: 'Support high concurrency access',
          },
          {
            icon: <Layers size={28} />,
            title: 'Modular',
            description: 'Loosely coupled architecture',
          },
          {
            icon: <Settings size={28} />,
            title: 'Easy Maintenance',
            description: 'Complete monitoring and alerting',
          },
          {
            icon: <Lock size={28} />,
            title: 'Access Control',
            description: 'Fine-grained permission control',
          },
          {
            icon: <Activity size={28} />,
            title: 'Real-time Monitor',
            description: 'Real-time device status monitoring',
          },
          {
            icon: <Users size={28} />,
            title: 'Multi-tenant',
            description: 'Support multi-organization and users',
          },
          {
            icon: <FileText size={28} />,
            title: 'Rich API',
            description: 'RESTful API for integration',
          },
        ],
      },
      cases: {
        badge: 'Use Cases',
        title: 'Serving Multiple Industry Clients',
        description: 'Our platform products are widely used in museums, exhibition halls, parks',
        items: [
          {
            tag: 'IoT Platform',
            title: 'Science Museum Control Platform',
            description: 'Unified management of 200+ exhibition devices',
          },
          {
            tag: 'Media Platform',
            title: 'Provincial Media Asset System',
            description: 'Managing 100,000+ media files',
          },
          {
            tag: 'Guide System',
            title: 'Palace Museum Smart Guide',
            description: 'Supporting 500,000+ DAU guide service',
          },
          {
            tag: 'Data Platform',
            title: 'Park Operations Analytics',
            description: 'Real-time park operations monitoring',
          },
        ],
      },
      techStack: {
        badge: 'Tech Stack',
        title: 'Advanced Technology Stack',
        items: [
          { name: 'Microservices', desc: 'Spring Cloud / Node.js' },
          { name: 'Cloud Native', desc: 'Docker / Kubernetes' },
          { name: 'Message Queue', desc: 'Kafka / RabbitMQ' },
          { name: 'Database', desc: 'MySQL / MongoDB / Redis' },
          { name: 'Search Engine', desc: 'Elasticsearch' },
          { name: 'Monitoring', desc: 'Prometheus / Grafana' },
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

      {/* Platforms Section */}
      <section className="section-py relative bg-white">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.platforms.badge}
            title={data.platforms.title}
            description={data.platforms.description}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {data.platforms.items.map((item, index) => (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.features.items.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 0.1}
                gradient="success"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="section-py relative bg-white overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="shape-blob shape-blob-blue"
            style={{
              width: '500px',
              height: '500px',
              top: '10%',
              left: '-10%',
            }}
            animate={{
              y: [0, 40, 0],
              x: [0, 30, 0],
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
            badge={data.techStack.badge}
            title={data.techStack.title}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {data.techStack.items.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-white border border-[var(--border-light)] hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Server size={20} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-[var(--text-primary)]">{tech.name}</h4>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{tech.desc}</p>
              </motion.div>
            ))}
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
