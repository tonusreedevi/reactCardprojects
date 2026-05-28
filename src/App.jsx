
import React from 'react';
import Card from './components/Card';

const App = () => {
    const jobs = [
  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    company: "Amazon",
    posted: "5 days ago",
    post: "Senior UI UX Designer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    company: "Google",
    posted: "2 weeks ago",
    post: "Frontend Developer",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Dhaka, Bangladesh",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
    company: "Meta",
    posted: "1 week ago",
    post: "React Engineer",
    tag: "Part Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Bangalore, India",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    company: "Apple",
    posted: "10 days ago",
    post: "iOS Developer",
    tag: "Full Time",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "California, USA",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    company: "Microsoft",
    posted: "3 days ago",
    post: "Cloud Engineer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Hyderabad, India",
  },

  {
    brand_logo:
      "https://static.vecteezy.com/system/resources/thumbnails/020/336/029/small/netflix-logo-netflix-icon-free-free-vector.jpg",
    company: "Netflix",
    posted: "4 weeks ago",
    post: "Backend Developer",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: "$100/hr",
    location: "Toronto, Canada",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
    company: "PayPal",
    posted: "6 days ago",
    post: "Security Engineer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "$115/hr",
    location: "Dhaka, Bangladesh",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    company: "IBM",
    posted: "2 days ago",
    post: "AI Research Intern",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Tokyo, Japan",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg",
    company: "Spotify",
    posted: "8 days ago",
    post: "Product Designer",
    tag: "Full Time",
    tag2: "Mid Level",
    pay: "$105/hr",
    location: "Stockholm, Sweden",
  },

  {
    brand_logo:
      "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg",
    company: "X (Twitter)",
    posted: "10 weeks ago",
    post: "Machine Learning Engineer",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Singapore",
  },
];
  return (
    <div className='parent'>
     {jobs.map(function(elem ,indx) {

       return <div key={indx}><Card company={elem.company }  post ={elem.post} brandLogo = {elem.brand_logo}  posted={elem.posted} tag={elem.tag}  tag2 ={elem.tag2} pay={elem.pay} location ={ elem.location}/></div> 
     })}
    </div>
  );
};

export default App;