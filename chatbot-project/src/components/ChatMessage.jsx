import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.png'
import './ChatMessage.css';

export function ChatMessage({ message, sender }) {
  // this called destructuring we make the code more shorter   
  // const message = props.message;
  //  const sender = props.sender;

  //  const {message , sender }= props;

  /*
    if (sender == "user") {
      return (
 
        <div>
          <img src="robot.png" width="50" />
          {message}
          
        </div>
      );
    }
 */

    
  return (
    <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
      {sender === 'robot' && (
        <img src={RobotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        
        {message}
        <div>hello</div>
      </div>
      {sender === 'user' && (
        <img src={UserProfileImage} className="chat-message-profile" />
      )}
      
    </div>
  );
}
