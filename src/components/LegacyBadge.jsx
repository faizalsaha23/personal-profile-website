import { Component } from 'react';
import styles from './LegacyBadge.module.css';
class LegacyBadge extends Component {
  constructor(props) { super(props); this.state = { campus: 'Asia Pacific College, Makati' }; }
  render() {
    return <div className={styles.badge} title="Student status">BSIT Student • {this.state.campus}</div>;
  }
}
export default LegacyBadge;
