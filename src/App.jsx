import Card from "./components/Card";

const App = () => {
  const jobs = [
  {
    id: 1,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDa7Lm3ijxl3S6UU3rQbIt01uy6SPL01wTseBuB1YI6g&s",
    company: "Google",
    posted: "2 days ago",
    role: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUUTMM2lhenNLnu8VO5J8t_Vin0wN51CxlOCs2NnfX2w&s=10",
    company: "Meta",
    posted: "5 days ago",
    role: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo4Bd3pWz45G-8_WNJLppTip8nE4LIjA_Pd694H2imHQ&s=10",
    company: "Apple",
    posted: "1 week ago",
    role: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    company: "Amazon",
    posted: "3 days ago",
    role: "Product Designer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Mumbai, India"
  },
  {
    id: 5,
    logo: "https://i.pinimg.com/736x/d3/d5/81/d3d581d91037cbcec254dbd8c4ea558a.jpg",
    company: "Microsoft",
    posted: "2 weeks ago",
    role: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Noida, India"
  },
  {
    id: 6,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCPFBAYC5FgdF9sEs-RHFrOr8w8Dj0b-qmOc5DNGOGf5df7Bwp__pa34Q&s=10",
    company: "Netflix",
    posted: "6 days ago",
    role: "React Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Pune, India"
  },
  {
    id: 7,
    logo: "https://images-eds-ssl.xboxlive.com/image?url=4rt9.lXDC4H_93laV1_eHHFT949fUipzkiFOBH3fAiZZUCdYojwUyX2aTonS1aIwMrx6NUIsHfUHSLzjGJFxxlyvkTw3vm8lDHAT6SkekwHrcwHLopCDvTyGZh.1M0.CVRUqHjjeIgZSHRj5T2UFWG1I4tVn2AcPXn4YvEsY_.Q-&format=source",
    company: "Adobe",
    posted: "10 days ago",
    role: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$88/hr",
    location: "Bangalore, India"
  },
  {
    id: 8,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx2xp09gxKvFPDzObUGYiX0gaFVIooCYNbi7ZMj_tQEQ&s",
    company: "Uber",
    posted: "3 weeks ago",
    role: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$98/hr",
    location: "Gurugram, India"
  },
  {
    id: 9,
    logo: "https://pbs.twimg.com/profile_images/1921980469052375040/E9jrHsYu_400x400.png",
    company: "Airbnb",
    posted: "4 days ago",
    role: "React UI Developer",
    tag1: "Remote",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Remote, India"
  },
  {
    id: 10,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeHuGUnyDkUa3LUc_QUC7GVV0QfSb8HN2GptJZyvifCJs1umIXwIKWeyE&s=10",
    company: "NVIDIA",
    posted: "1 month ago",
    role: "Frontend Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Bangalore, India"
  }
];

  return (
    <div className="parent">
    {jobs.map(function(elem,idx){

      return <div key = {idx}>
        <Card company ={elem.company} post={elem.posted}  role={elem.role} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} logo={elem.logo} />
        </div>
    })}
     
    </div>
  );
};

export default App;
