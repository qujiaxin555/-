import { User, Mail, Phone, MapPin, Github, Linkedin, Twitter, ArrowLeft, Briefcase, Calendar, Award, Code } from 'lucide-react';

interface PersonalCardProps {
  onBack?: () => void;
}

export const PersonalCard = ({ onBack }: PersonalCardProps) => {
  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker'];
  const achievements = [
    { icon: Award, label: '5年经验', desc: '全栈开发' },
    { icon: Code, label: '100+', desc: '项目交付' },
    { icon: Briefcase, label: '3家', desc: '知名企业' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {onBack && (
        <div className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100">
          <div className="container mx-auto px-4 py-3">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-all duration-300 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">返回首页</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-center p-4 py-8">
        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative">
              <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                <div className="bg-white p-3 rounded-full shadow-xl border-4 border-white/20">
                  <div className="w-36 h-36 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-inner">
                    <User className="w-18 h-18 text-white drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-24 pb-8 px-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                张三
              </h1>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Briefcase className="w-4 h-4 text-indigo-500" />
                <p className="text-indigo-600 font-semibold">全栈开发工程师</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" />
                <span>2019年至今 · 5年工作经验</span>
              </div>
            </div>

            <p className="text-gray-600 text-center mb-8 text-sm leading-relaxed px-4">
              热爱技术，专注于构建优雅的 Web 应用。拥有 5 年以上开发经验，擅长 React、Node.js 和云原生技术。
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-4 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                >
                  <item.icon className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">邮箱</p>
                  <p className="text-gray-800 font-medium">zhangsan@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">电话</p>
                  <p className="text-gray-800 font-medium">+86 138-0000-0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">地址</p>
                  <p className="text-gray-800 font-medium">北京市朝阳区</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">专业技能</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-sm font-medium hover:from-indigo-200 hover:to-purple-200 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <a
                href="#"
                className="w-12 h-12 bg-gray-100 hover:bg-indigo-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gray-100 hover:bg-cyan-500 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};