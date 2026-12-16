import {
  PiArrowUpBold, PiBezierCurveBold, PiCodeBold, PiLightningFill,
  PiMagnifyingGlassBold, PiPlayFill, PiRobotBold, PiShieldCheckBold, PiTargetBold,
} from 'react-icons/pi';
import '../craft.css';

const crafts = [
  {
    title: 'Backend Development', icon: 'code', keycap: PiCodeBold, color: 'violet',
    text: 'I build the APIs behind restaurant search, live order tracking and checkout, from database queries to caching.',
    tools: ['Node.js', 'Postgres', 'Redis'],
  },
  {
    title: 'Machine Learning', icon: 'pen', keycap: PiBezierCurveBold, color: 'lime',
    text: 'I fine-tuned BioMistral on 2,000 medical examples and tested its answers on a separate set of clinical questions.',
    tools: ['PyTorch', 'LoRA', 'CUDA'],
  },
  {
    title: 'AI Engineering', icon: 'motion', keycap: PiPlayFill, color: 'pink',
    text: 'I build tools that help patients, doctors and researchers find evidence about CAR-T cell therapy.',
    tools: ['Python', 'FAISS', 'MedCPT'],
  },
];

const practices = [
  {
    title: 'Research', icon: 'search', keycap: PiMagnifyingGlassBold, color: 'blue',
    text: 'My medical search pipeline finds relevant studies first. The model uses those passages to answer each question.',
    tools: ['MedCPT', 'FAISS'],
  },
  {
    title: 'Speed', icon: 'bolt', keycap: PiLightningFill, color: 'gold',
    text: 'I cache answers to similar questions so people can get a response without waiting for the model to run again.',
    tools: ['Redis', 'Embeddings'],
  },
  {
    title: 'Precision', icon: 'target', keycap: PiTargetBold, color: 'pink',
    text: 'I test whether a reply answers the question and whether the sources support its claims on every code change.',
    tools: ['Ragas', 'LangSmith'],
  },
  {
    title: 'Security', icon: 'shield', keycap: PiShieldCheckBold, color: 'lime',
    text: 'The API checks each user’s role before routing a question to the patient, clinician or researcher index.',
    tools: ['JWT', 'Role-based access'],
  },
  {
    title: 'Deployment', icon: 'rocket', keycap: PiArrowUpBold, color: 'violet',
    text: 'I serve a seven-billion-parameter model through Flask and adjust its precision to fit the available GPU memory.',
    tools: ['Flask', 'CUDA'],
  },
  {
    title: 'Agents', icon: 'bot', keycap: PiRobotBold, color: 'black',
    text: 'I use Llama to identify the intent behind a question and route it to the right model for the task.',
    tools: ['Llama 3.1', 'Model routing'],
  },
];

// Each row is a pose in the reference. The selected icon rises to slot 0
// while the others rotate around the spark above the presenter's palm.
const practiceSlots = [
  [0, 1, 2, 3, 4, 5],
  [6, 0, 2, 3, 4, 5],
  [1, 2, 0, 7, 5, 8],
  [2, 3, 7, 0, 8, 9],
  [2, 3, 4, 5, 0, 9],
  [2, 3, 5, 8, 9, 0],
];

function Presenter({ ai, entries, step }) {
  const mirrored = !ai && step === 1;
  const symbols = (
    <>
      {ai && <img className="craft-spark" src="/craft/spark.svg" alt="" />}
      {ai && <img className="craft-star" src="/craft/star.svg" alt="" />}
      {entries.map(({ icon }, index) => {
        const slot = ai ? practiceSlots[step][index] : (index - step + entries.length) % entries.length;
        return <img key={icon} alt="" className={`craft-slot-${slot}`} src={`/craft/${icon}.${ai ? "svg" : "webp"}`} />;
      })}
    </>
  );
  return (
    <div className={`craft-stage craft-pose-${ai ? 'ai' : step}`} aria-hidden="true">
      <div className="craft-arrangement">
        <div className="craft-props craft-projection">{symbols}</div>
        <div className="craft-figure" key={String(mirrored)}>
          <img className="craft-person" src="/presenting.webp" alt="" />
        </div>
        <div className="craft-props">{symbols}</div>
      </div>
    </div>
  );
}

export default function Craft({ ai, step, jump }) {
  const entries = ai ? practices : crafts;
  const heading = ai ? 'ai-title' : 'craft-title';
  return (
    <section className={`craft${ai ? ' craft-ai' : ''}`} aria-labelledby={heading}>
      <p className="craft-label">( {ai ? 'Prompt Engineering' : 'What I do'} )</p>
      <h2 className="craft-title" id={heading}>
        <span>{ai ? 'Fourth craft:' : 'Three crafts,'}</span>{' '}
        <span>{ai ? 'prompting.' : 'one workflow.'}</span>
      </h2>
      <Presenter ai={ai} entries={entries} step={step} />
      <div className="craft-panel">
        {entries.map(({ title, icon, keycap: Keycap, color, text, tools }, index) => (
          <div className="craft-row" key={icon}>
            <h3>
              <button type="button" aria-expanded={step === index} aria-controls={`craft-${icon}`}
                onClick={() => jump(index)}>
                <span className={`craft-key craft-key-${color}`}><Keycap aria-hidden="true" /></span>
                <strong>{title}</strong>
              </button>
            </h3>
            <div className="craft-description" id={`craft-${icon}`} aria-hidden={step !== index}>
              <div>
                <p>{text}</p>
                <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
