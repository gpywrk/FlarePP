import {
  Edit,
  Clock,
  Upload,
  ArrowRight,
  Check,
  Star,
  Youtube
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';
import { WavyBackground } from '@/components/ui/wavy-background';
import { LampContainer } from '@/components/ui/lamp';
import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text';
import { StickyScroll } from '@/components/ui/sticky-scroll-reveal';
// import { TextRevealCard } from '@/components/ui/text-reveal-card';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import { FloatingNav } from '@/components/ui/floating-navbar';
// import { SparklesCore } from '@/components/ui/sparkles';

// Import assets
import UploadRawFootage from '@/assets/Home/Upload-Raw-Footage.svg';
import ConnectWithEditors from '@/assets/Home/Connect-With-Editors.svg';
import ReviewAndProvideFeedback from '@/assets/Home/Review-And-Provide-Feedback.svg';
import PublishToYouTube from '@/assets/Home/Publish-to-YouTube.svg';

const Hero = () => {
  const words = [
    { text: "Transform " },
    { text: "Your", className: "" },
    { text: "Content ", className: "text-purple-600" },
    { text: "Creation " },
    { text: "Workflow" },
  ];

  return (
    <section className="relative h-full w-full">
      <WavyBackground
        backgroundFill="white"
        colors={[
          "#6366f1",
          "#8b5cf6",
          "#ec4899",
          "#f43f5e",
          "#3b82f6"
        ]}
        waveOpacity={0.3}
      >
        <div className="container mx-auto px-4 pt-32 mt-10">
          <div className="max-w-7xl mx-auto text-center">

            <TypewriterEffectSmooth words={words} />



            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-8"
            >
              <TextGenerateEffect
                words="Collaborate seamlessly with professional editors - creating amazing content"
                className="text-xl text-gray-600 max-w-3xl mx-auto"
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="mt-12 flex justify-center gap-6"
            >
              <Button className="relative overflow-hidden rounded-full px-8 py-6 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-lg">
                <span className="relative z-10">Get Started Free</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity" />
              </Button>
            </motion.div>

            <div className="my-10 relative">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative rounded-3xl shadow-2xl overflow-hidden border border-gray-200 backdrop-blur-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 to-blue-100/30" />
                <div className="relative p-8">
                  <StickyScroll content={[
                    { title: "Real-time Collaboration", description: "Work with editors in real-time with integrated feedback tools", content: <img src={ReviewAndProvideFeedback} alt="Review and Provide Feedback" /> },
                    { title: "Smart Matching", description: "AI-powered editor matching based on your content style", content: <img src={ConnectWithEditors} alt="Connect With Editors" /> },
                    { title: "One-Click Publishing", description: "Direct YouTube integration for instant publishing", content: <img src={PublishToYouTube} alt="Publish To YouTube" /> }
                  ]} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </WavyBackground>
    </section>
  );
};



const Features = () => {
  return (
    <section id="features" className="relative z-10 container mx-auto px-4 py-20 mt-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why PeerTube is a Game-Changer</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          PeerTube streamlines the entire editing process, saving creators time and helping editors find great projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FeatureCard
          icon={Clock}
          title="Save Hours of Editing Time"
          description="Focus on creating content while professional editors handle the technical details."
          delay={100}
        />
        <FeatureCard
          icon={Upload}
          title="One-Click YouTube Upload"
          description="Publish directly to YouTube without dealing with complicated file transfers."
          delay={200}
        />
        <FeatureCard
          icon={Edit}
          title="Find Your Perfect Editor"
          description="Connect with editors who understand your style and vision."
          delay={300}
        />
        <FeatureCard
          icon={Youtube}
          title="Scale Your Content"
          description="Increase your output and grow your channel without increasing your workload."
          delay={400}
        />
        <FeatureCard
          icon={Check}
          title="Easy Review Process"
          description="Provide feedback and request revisions through an intuitive interface."
          delay={500}
        />
        <FeatureCard
          icon={Star}
          title="Build Your Portfolio"
          description="Editors can showcase their work and build a reputation in the community."
          delay={600}
        />
      </div>
    </section>
  );
};

const Workflow = () => {
  const workflowSteps = [
    {
      title: "Upload & Describe",
      content: "Easily upload raw footage and add editing instructions",
      image: UploadRawFootage
    },
    {
      title: "Smart Matching",
      content: "Our AI matches you with the perfect editor",
      image: ConnectWithEditors
    },
    {
      title: "Collaborate & Refine",
      content: "Real-time feedback and version control",
      image: ReviewAndProvideFeedback
    },
    {
      title: "Publish & Grow",
      content: "Direct YouTube publishing with analytics",
      image: PublishToYouTube
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-6xl font-bold mb-6">
            <AnimatedShinyText>Streamlined Workflow</AnimatedShinyText>
          </h2>
          <TextGenerateEffect
            words="From raw footage to published masterpiece in 4 simple steps"
            className="text-xl text-gray-600"
          />
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-blue-500 transform -translate-x-1/2" />

          {workflowSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className={`flex flex-col md:flex-row items-center mb-20 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="md:w-1/2 p-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-64 object-contain p-6"
                  />
                </motion.div>
              </div>

              <div className="md:w-1/2 p-8 text-center md:text-left">
                <div className="inline-flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center text-xl font-bold mr-4">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-lg">{step.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-xl cursor-pointer p-6 shadow-lg border border-gray-100 flex flex-col items-start gap-4 transform hover:scale-105 transition-all duration-300" style={{ animationDelay: `${delay}ms` }}>
    <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function Home() {
  const navItems = [
    { name: "Features", link: "#features" },
    { name: "Workflow", link: "#workflow" },
    { name: "Pricing", link: "#pricing" },
  ];

  return (
    <div className="relative w-full overflow-hidden">
      <FloatingNav navItems={navItems} />

      <Hero />
      <Features />
      <Workflow />

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 container mx-auto px-4 py-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Creators Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join the community of creators who've transformed their content creation process.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-red-400 mr-4"></div>
              <div>
                <h4 className="font-bold">Sarah Jenkins</h4>
                <p className="text-gray-500 text-sm">Travel Vlogger, 500K+ subscribers</p>
              </div>
            </div>
            <p className="text-gray-700">"PeerTube has completely changed how I create. I can now upload content twice a week instead of once, and the quality has actually improved!"</p>
            <div className="flex mt-4">
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-400 mr-4"></div>
              <div>
                <h4 className="font-bold">Mark Thompson</h4>
                <p className="text-gray-500 text-sm">Tech Reviewer, 250K+ subscribers</p>
              </div>
            </div>
            <p className="text-gray-700">"Finding an editor who understands tech was always a challenge. PeerTube matched me with someone who gets my content and style perfectly."</p>
            <div className="flex mt-4">
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-green-400 mr-4"></div>
              <div>
                <h4 className="font-bold">Jessica Lee</h4>
                <p className="text-gray-500 text-sm">Makeup Artist, 1M+ subscribers</p>
              </div>
            </div>
            <p className="text-gray-700">"The time I've saved with PeerTube has allowed me to focus on creating better content and growing my brand partnerships. It's been a game-changer."</p>
            <div className="flex mt-4">
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
              <Star className="text-yellow-500" size={16} />
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-4 py-10">
        <div className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl p-12 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-[url('/api/placeholder/600/300')] opacity-10 mix-blend-overlay"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Ready to Transform Your Content Creation?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto relative z-10">
            Join PeerTube today and connect with talented editors who can take your content to the next level.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 py-6 px-8 text-lg cursor-pointer">
              Join as Creator <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="outline" className="bg-transparent cursor-pointer border-white text-white hover:bg-white/10 py-6 px-8 text-lg">
              I'm an Editor
            </Button>
          </div>
        </div>
      </section>
      
      {/* Coming Soon */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Coming Soon</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're constantly improving PeerTube with new features to make content creation even easier.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="h-16 w-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <div className="h-8 w-8 bg-purple-600 rounded-full"></div>
            </div>
            <h3 className="text-xl font-bold mb-3">AI-Powered Enhancements</h3>
            <p className="text-gray-600">Intelligent suggestions for transitions, effects, and pacing to elevate your content.</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <div className="h-8 w-8 bg-blue-600 rounded-full"></div>
            </div>
            <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
            <p className="text-gray-600">Track performance metrics and gain insights to improve your content strategy.</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <div className="h-8 w-8 bg-green-600 rounded-full"></div>
            </div>
            <h3 className="text-xl font-bold mb-3">Mobile App</h3>
            <p className="text-gray-600">Upload footage directly from your phone and manage your projects on the go.</p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-50 py-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
            <div className="md:w-1/3">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <Edit size={20} className="text-white" />
                </div>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">PeerTube</span>
              </div>
              <p className="text-gray-600 mb-6">Connecting YouTube creators with professional editors to streamline the content creation process.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold mb-4 text-gray-900">Platform</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Features</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Pricing</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">For Creators</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">For Editors</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold mb-4 text-gray-900">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">About Us</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Careers</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Blog</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Contact</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold mb-4 text-gray-900">Resources</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Help Center</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Community</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">Tutorials</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-purple-600">API</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500">©️ 2025 PeerTube. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-purple-600">Terms</a>
              <a href="#" className="text-gray-500 hover:text-purple-600">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-purple-600">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
      
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}