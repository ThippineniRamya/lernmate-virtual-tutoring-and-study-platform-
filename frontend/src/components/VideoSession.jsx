import React, { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { X } from 'lucide-react';

const VideoSession = ({ session, onClose }) => {
  const { user } = useAuth();
  const meetingRef = useRef(null);

  useEffect(() => {
    if (meetingRef.current) {
      initializeMeeting();
    }
  }, []);

  const initializeMeeting = async () => {
    const appID = 1413583199;
    const serverSecret = "d2e8fdfbe7d43749ecbf3c6a5e3710ae";
    const roomID = `session-${session?.id || Date.now()}`;
    const userID = `user_${user?.id || Date.now()}`;
    const userName = user?.name || "Guest";

    console.log('Initializing Zego meeting with:', {
      appID,
      roomID,
      userID,
      userName
    });

    try {
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomID,
        userID,
        userName
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      
      zp.joinRoom({
        container: meetingRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showPreJoinView: true,
        showUserList: true,
        showChat: true,
        showScreenSharingButton: true,
        showLeavingView: true,
        onLeaveRoom: () => {
          console.log('User left the room');
          onClose();
        },
        onJoinRoom: () => {
          console.log('User joined the room');
        },
        onUserJoin: (userList) => {
          console.log('Users joined:', userList);
        },
        onUserLeave: (userList) => {
          console.log('Users left:', userList);
        }
      });
    } catch (error) {
      console.error('Failed to initialize Zego meeting:', error);
    }
  };

  return (
    <div className="video-session-overlay">
      <div className="video-session-header">
        <div className="session-info">
          <h3>{session?.subject || 'Video Session'}</h3>
          <p>Room: session-{session?.id || Date.now()}</p>
        </div>
        <button onClick={onClose} className="close-btn">
          <X size={24} />
        </button>
      </div>
      
      <div 
        ref={meetingRef}
        className="video-session-container"
      />

      <style>{`
        .video-session-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #000;
          z-index: 1000;
          display: flex;
          flex-direction: column;
        }

        .video-session-header {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1001;
          backdrop-filter: blur(10px);
        }

        .session-info h3 {
          margin: 0 0 4px 0;
          font-size: 1.125rem;
          font-weight: 600;
        }

        .session-info p {
          margin: 0;
          font-size: 0.875rem;
          opacity: 0.8;
        }

        .close-btn {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .video-session-container {
          flex: 1;
          width: 100%;
          height: 100%;
        }

        /* Zego UIKit styles */
        .video-session-container > div {
          width: 100% !important;
          height: 100% !important;
        }

        @media (max-width: 768px) {
          .video-session-header {
            padding: 12px 16px;
          }

          .session-info h3 {
            font-size: 1rem;
          }

          .session-info p {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default VideoSession;
