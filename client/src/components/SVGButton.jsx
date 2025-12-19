import ButtonSvg from "../assets/svg/ButtonSvg";
import { cn } from "../lib/utils";


const SVGButton = ({ className, href, onClick, children, variant, white, px, shadowColor, disabled}) => {
  const classes = cn("button relative inline-flex items-center justify-center px-5 h-11 transition-all", className, px);
  const styles = { "--shadow-color": shadowColor };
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

    <button className={classes} onClick={onClick} style={styles} disabled={disabled}>
      {children}
      {renderSVG()}
    </button>
  );
  const renderLink = () => (
    <a href={href} className={classes} onClick={onClick} style={styles} disabled={disabled}>
      {children}
      {renderSVG()}
    </a>
  );

  return href ? renderLink() : renderButton();
}

export default SVGButton;