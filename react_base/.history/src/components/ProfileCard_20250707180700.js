import Proptypes from 'prop-types';
const ProfileCard = ({ name, image, github, description,title }) => {
  return (
    <div className="card">
      <img src={image} alt={name} className="image" />
      <h2 className='name'>{name}</h2>
      <p className='title'>{title}</p>
      <p className='description'>{description}</p>
      <div className='github'>
        <img src={github} alt={name} className="github" />
        {github.map((item,index) => (
          <a key={index} href={item.url} target="_blank" rel="noopener noreferrer" className="github" >{item.icon}</a>
        ))}
      </div>
      
    </div>
  );
};
ProfileCard.propTypes = {
  name: Proptypes.string.isRequired,
  image: Proptypes.string.isRequired,
  github: Proptypes.arrayOf(
    Proptypes.shape({
    url: Proptypes.string.isRequired,
    icon: Proptypes.string.isRequired
  })),
  description: Proptypes.string,
  title: Proptypes.string.isRequired,
}
ProfileCard.defaultProps = {
  title: '未知',
  description:'暂无描述',
  github: [],
}
export default ProfileCard;