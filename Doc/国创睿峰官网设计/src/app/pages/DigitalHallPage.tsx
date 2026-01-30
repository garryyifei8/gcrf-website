import { PageHero } from '@/app/components/PageHero';
import { SectionHeader } from '@/app/components/SectionHeader';
import { FeatureCard } from '@/app/components/FeatureCard';
import { CaseCard } from '@/app/components/CaseCard';
import {
  Lightbulb,
  FileText,
  Cog,
  Monitor,
  Wrench,
  Building2,
  School,
  Store,
  Factory,
  Landmark,
  Castle,
} from 'lucide-react';

interface DigitalHallPageProps {
  lang?: 'zh' | 'en';
}

export function DigitalHallPage({ lang = 'zh' }: DigitalHallPageProps) {
  const content = {
    zh: {
      hero: {
        badge: '数字展馆',
        title: '数字展馆全流程解决方案',
        description: '从策划、内容制作、系统集成到展示呈现，提供一站式数字展馆服务',
      },
      services: {
        badge: '全场景服务',
        title: '五位一体服务链',
        items: [
          {
            icon: <Lightbulb size={28} />,
            title: '策划',
            description: '展馆主题策划、内容规划、互动体验设计',
          },
          {
            icon: <FileText size={28} />,
            title: '内容',
            description: '多媒体内容制作、3D建模、动画视频制作',
          },
          {
            icon: <Cog size={28} />,
            title: '集成',
            description: '软硬件系统集成、展项控制系统开发',
          },
          {
            icon: <Monitor size={28} />,
            title: '呈现',
            description: 'LED显示、投影系统、VR/AR设备部署',
          },
          {
            icon: <Wrench size={28} />,
            title: '运维',
            description: '系统维护、内容更新、技术支持',
          },
        ],
      },
      scenes: {
        badge: '应用场景',
        title: '多场景类型支持',
        description: '为不同类型的展馆提供定制化解决方案',
        items: [
          {
            icon: <Building2 size={28} />,
            title: '企业展厅',
            description: '品牌形象展示、产品互动体验、企业文化传播',
          },
          {
            icon: <School size={28} />,
            title: '科技馆',
            description: '科普互动展项、沉浸式体验空间、教育娱乐结合',
          },
          {
            icon: <Store size={28} />,
            title: '博物馆',
            description: '文物数字化展示、历史场景还原、智能导览服务',
          },
          {
            icon: <Factory size={28} />,
            title: '产业园区',
            description: '园区规划展示、招商引资平台、智慧管理系统',
          },
          {
            icon: <Landmark size={28} />,
            title: '政府展馆',
            description: '政务公开展示、城市规划沙盘、便民服务窗口',
          },
          {
            icon: <Castle size={28} />,
            title: '文化场馆',
            description: '非遗数字化、文化体验互动、创意内容展示',
          },
        ],
      },
      cases: {
        badge: '案例展示',
        title: '精选项目案例',
        description: '我们为众多客户打造了优秀的数字展馆项目',
        items: [
          {
            tag: '企业展厅',
            title: '某科技公司展厅',
            description: '打造智能化、科技感的品牌展示空间',
          },
          {
            tag: '科技馆',
            title: '深圳科技馆',
            description: 'AR/VR互动展项，提升参观体验',
          },
          {
            tag: '博物馆',
            title: '历史文化博物馆',
            description: '文物数字化保护与展示系统',
          },
          {
            tag: '规划馆',
            title: '城市规划展览馆',
            description: '数字沙盘与城市3D可视化',
          },
        ],
      },
    },
    en: {
      hero: {
        badge: 'Digital Exhibition Hall',
        title: 'Full-Process Digital Exhibition Solutions',
        description: 'One-stop services from planning, content production, to system integration and display',
      },
      services: {
        badge: 'Full-Scene Services',
        title: 'Five-In-One Service Chain',
        items: [
          {
            icon: <Lightbulb size={28} />,
            title: 'Planning',
            description: 'Theme planning, content planning, interactive experience design',
          },
          {
            icon: <FileText size={28} />,
            title: 'Content',
            description: 'Multimedia production, 3D modeling, animation video',
          },
          {
            icon: <Cog size={28} />,
            title: 'Integration',
            description: 'System integration, exhibition control system development',
          },
          {
            icon: <Monitor size={28} />,
            title: 'Presentation',
            description: 'LED display, projection system, VR/AR equipment',
          },
          {
            icon: <Wrench size={28} />,
            title: 'Maintenance',
            description: 'System maintenance, content updates, technical support',
          },
        ],
      },
      scenes: {
        badge: 'Application Scenarios',
        title: 'Multi-Scene Type Support',
        description: 'Customized solutions for different types of exhibition halls',
        items: [
          {
            icon: <Building2 size={28} />,
            title: 'Corporate Showroom',
            description: 'Brand display, product experience, culture communication',
          },
          {
            icon: <School size={28} />,
            title: 'Science Museum',
            description: 'Interactive exhibitions, immersive experience space',
          },
          {
            icon: <Store size={28} />,
            title: 'Museum',
            description: 'Digital display, historical scene restoration',
          },
          {
            icon: <Factory size={28} />,
            title: 'Industrial Park',
            description: 'Park planning display, investment platform',
          },
          {
            icon: <Landmark size={28} />,
            title: 'Government Hall',
            description: 'Government affairs display, city planning sandbox',
          },
          {
            icon: <Castle size={28} />,
            title: 'Cultural Venue',
            description: 'Cultural heritage digitization, interactive experience',
          },
        ],
      },
      cases: {
        badge: 'Case Studies',
        title: 'Featured Projects',
        description: 'We have created excellent digital exhibition projects',
        items: [
          {
            tag: 'Corporate',
            title: 'Tech Company Showroom',
            description: 'Creating intelligent brand display space',
          },
          {
            tag: 'Science Museum',
            title: 'Shenzhen Science Museum',
            description: 'AR/VR interactive exhibitions',
          },
          {
            tag: 'Museum',
            title: 'Historical Museum',
            description: 'Digital protection and display system',
          },
          {
            tag: 'Planning Hall',
            title: 'Urban Planning Hall',
            description: 'Digital sand table and city 3D visualization',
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

      {/* Services Section */}
      <section className="section-py relative bg-white">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.services.badge}
            title={data.services.title}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {data.services.items.map((item, index) => (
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

      {/* Scenes Section */}
      <section className="section-py relative bg-[var(--bg-secondary)]">
        <div className="container-custom relative z-10">
          <SectionHeader
            badge={data.scenes.badge}
            title={data.scenes.title}
            description={data.scenes.description}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {data.scenes.items.map((item, index) => (
              <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 0.1}
                gradient="secondary"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cases Section */}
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
    </div>
  );
}
