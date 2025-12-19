import ButtonSvg from "../assets/svg/ButtonSvg";
import { cn } from "../lib/utils"

const Button = ({ className, href, onClick, children, variant, white, px, color, shadow, disabled }) => {
  const classes = cn("button relative inline-flex items-center justify-center px-5 h-11 transition", className,
    variant === "violet" ? "violet-btn" : "", px);
  const renderSVG = () => {
    return variant === "SVG" ? 
    (
    <>
      {ButtonSvg(white)}
    </>
    ) :
    (
    <>
    </>
    ); 
    
  };
  
  const renderButton = () => (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {children}
      {renderSVG()}
    </button>
  );
  const renderLink = () => (
    <a href={href} className={classes}>
      {children}
      {renderSVG()}
    </a>
  );

  return href ? renderLink() : renderButton();
}

export default Button;