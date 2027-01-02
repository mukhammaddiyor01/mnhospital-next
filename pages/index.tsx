import type { NextPage } from 'next';
import withLayoutMain from '@/libs/components/layout/LayoutHome';
import ClinicalHome from '@/libs/components/homepage/ClinicalHome';
import DemoNotice from '@/libs/components/demo/DemoNotice';

const Home: NextPage = () => (
	<>
		<ClinicalHome />
		<DemoNotice />
	</>
);

export default withLayoutMain(Home);
