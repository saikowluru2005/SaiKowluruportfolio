import './Dashboard.css'
import Grid from '../Components/Grid.jsx'
import Education from '../Components/Education.jsx'
import Exp from '../Components/Exp.jsx'
import Tech from '../Components/Tech.jsx'
import Projects from '../Components/Projects.jsx'
const Dashboard = ({ repos, selectedSkill, setSelectedSkill, loading }) => {
  return (
    <div className='main'>
      <div className="leftPane">
        <Grid />
        <Education />
        <Exp />
        <Tech setSelectedSkill={setSelectedSkill} selectedSkill={selectedSkill} />
      </div>
      <div className="rightPane">
        <Projects
          repos={repos}
          selectedSkill={selectedSkill}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default Dashboard;
