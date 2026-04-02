import React from 'react';
import { Cpu, Network, Radio, Wifi, Cloud, Server } from 'lucide-react';
import { technologies } from '../data/mock';

const iconMap = {
  KNX: Cpu,
  Zigbee: Radio,
  'Z-Wave': Wifi,
  'IP Based Systems': Network,
  'IoT Integration': Cloud,
  'BMS Systems': Server
};

const Technology = () => {
  return (
    <section className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="display-large text-white mb-6">Technology & Integration</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="body-large text-white/85 max-w-3xl mx-auto">
            We leverage cutting-edge technologies and industry-leading protocols for seamless integration
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => {
            const IconComponent = iconMap[tech.name];
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-all duration-500"></div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  {/* Icon with Glow */}
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all duration-500">
                      <IconComponent className="text-blue-500" size={40} />
                    </div>
                    {/* Glow Ring */}
                    <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 transition-all duration-500 group-hover:scale-125"></div>
                  </div>

                  {/* Title */}
                  <h3 className="heading-2 text-white mb-3 group-hover:text-blue-500 transition-colors">
                    {tech.name}
                  </h3>

                  {/* Description */}
                  <p className="body-small text-white/75">
                    {tech.description}
                  </p>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500/0 group-hover:border-blue-500/50 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-500/0 group-hover:border-blue-500/50 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Additional Tech Images */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            "https://images.unsplash.com/photo-1629837093109-11325d6e7afd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwyfHxuZXR3b3JrJTIwc2VydmVyJTIwcm9vbXxlbnwwfHx8fDE3NzE1ODI1NjN8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwzfHxuZXR3b3JrJTIwc2VydmVyJTIwcm9vbXxlbnwwfHx8fDE3NzE1ODI1NjN8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1691435828932-911a7801adfb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc2VydmVyJTIwcm9vbXxlbnwwfHx8fDE3NzE1ODI1NjN8MA&ixlib=rb-4.1.0&q=85"
          ].map((image, index) => (
            <div key={index} className="group relative h-64 overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-500">
              <img
                src={image}
                alt={`Technology ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
