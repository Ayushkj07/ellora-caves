import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface Card3DProps {
  title: string;
  description: string;
  image: string;
  link: string;
  index: number;
}

const Card3D = ({ title, description, image, link, index }: Card3DProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <Link to={link} className="block card-3d group">
        <div className="glass rounded-xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_0_30px_hsl(35,70%,55%,0.15)]">
          <div className="aspect-[16/10] overflow-hidden relative">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>
          <div className="p-5 relative">
            <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm mt-2 line-clamp-2">{description}</p>
            <span className="inline-block mt-3 text-primary text-sm font-body opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
              Explore →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default Card3D;
