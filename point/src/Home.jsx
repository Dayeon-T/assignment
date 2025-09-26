import './Home.css';
export default function Home() {
  return (
    <div className="home">
      <div className="home-header">
        <div className='header-menu'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <g clip-path="url(#clip0_38_82)">
      <path d="M4 15H20V13H4V15ZM4 19H20V17H4V19ZM4 11H20V9H4V11ZM4 5V7H20V5H4Z" fill="#323232"/>
    </g>
    <defs>
      <clipPath id="clip0_38_82">
        <rect width="24" height="24" fill="white"/>
      </clipPath>
    </defs>
          </svg>
        </div>
        <div className='header-alert'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <g clip-path="url(#clip0_38_83)">
              <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V11C18 7.93 16.37 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.64 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16ZM16 17H8V11C8 8.52 9.51 6.5 12 6.5C14.49 6.5 16 8.52 16 11V17Z" fill="#525252"/>
            </g>
            <defs>
              <clipPath id="clip0_38_83">
                <rect width="24" height="24" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>

      </div>
        <div className="home-notice">
          <div className='notice-icon'>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <g clip-path="url(#clip0_38_84)">
    <path d="M15 9.16671V10.8334H18.3334V9.16671H15ZM13.3334 14.675C14.1334 15.2667 15.175 16.05 16 16.6667C16.3334 16.225 16.6667 15.775 17 15.3334C16.175 14.7167 15.1334 13.9334 14.3334 13.3334C14 13.7834 13.6667 14.2334 13.3334 14.675ZM17 4.66671C16.6667 4.22504 16.3334 3.77504 16 3.33337C15.175 3.95004 14.1334 4.73337 13.3334 5.33337C13.6667 5.77504 14 6.22504 14.3334 6.66671C15.1334 6.06671 16.175 5.29171 17 4.66671ZM3.33335 7.50004C2.41669 7.50004 1.66669 8.25004 1.66669 9.16671V10.8334C1.66669 11.75 2.41669 12.5 3.33335 12.5H4.16669V15.8334H5.83335V12.5H6.66669L10.8334 15V5.00004L6.66669 7.50004H3.33335ZM12.9167 10C12.9167 8.89171 12.4334 7.89171 11.6667 7.20837V12.7834C12.4334 12.1084 12.9167 11.1084 12.9167 10Z" fill="#323232"/>
  </g>
  <defs>
    <clipPath id="clip0_38_84">
      <rect width="20" height="20" fill="white"/>
    </clipPath>
  </defs>
</svg>
          </div>
          <p className='notice-text'>대충 공지사항 들어갈 자리임요ㅋ</p>
        </div>
        <div className="home-profile">
          <div className="profile-content-with-padding">
            <div className='profile-info'>
              <div className="profile-photo"></div>
              <div className='profile-text'>
                <p className='profile-name'>꼴찌는 면한 김민재</p>
                <p className='profile-school'>서울고등학교 2학년 3반</p>
              </div>
            </div>
            <div className='profile-level'>
              <div className='level-info'>
                <p className='level'>Lv.3</p>
                <p className='level'>120/200 XP</p>
              </div>
              <div className='level-bar'></div>
              <div className='xp-progress'></div>
            </div>
          </div>
          <div className='profile-pointinfo'>
            <div className='point'>
              <p className='infotitle'>포인트</p> 
              <p className='pointnum'>999<sapn className='p'>P</sapn></p>
              </div>
            <div className='badge'>
              <p className='infotitle'>획득뱃지</p> 
              <p className='pointnum'>999<sapn className='p'>개</sapn></p></div>
            
            <div className='coupon'>
              <p className='infotitle'>쿠폰</p>
              <p className='pointnum'>999<sapn className='p'>장</sapn></p>
              </div>
          </div>

          <button className='attend'>오늘의 출석 도장찍기</button>

                       
              <div className="assign-progress">
                <div className='assign'>
                <p className='progress-title'>진행중인 과제</p>
                <p className='progress-num'>16</p>
                </div>
                <div className='assign'>
                <p className='progress-title'>기다리는 과제</p>
                <p className='progress-num'>56</p>
                </div>
                <div className='assign'>
                <p className='progress-title'>완료한 과제</p>
                <p className='progress-num'>154</p>
                </div>
              </div>
          
        </div>
        <div className="home-assignment"></div>
        

    </div>
  );
}