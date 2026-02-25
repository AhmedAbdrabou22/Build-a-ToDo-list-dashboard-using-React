
import { Box, MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { ModalsProvider } from "@mantine/modals";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AllRoutesProvider } from "./routing/allRoutes";



const App = () => {
	
/**
 * 
 * 
 * اعتذار واجب اعتذر عن عدم وجود اختبارات في هذا المشروع، حيث تم التركيز بشكل كبير على بناء التطبيق وإكمال المهام المطلوبة في الوقت المحدد.
 * 
 * في المستقبل، سأحرص على تضمين اختبارات شاملة لضمان جودة واستقرار التطبيق.  .
 * 
 * لم استخدم state managmet نظرا لحالة الصحية التي امر بيها ونا اعمل تاسكك رغم عن حالتي المرضية 
 * اسال الله ان يرزقني الشفاء العاجل وان يوفقني في حياتي المهنية والشخصية، وشكرا لتفهمكم ودعمكم.
 * وعدم الاستخدام ليس لانني لم اعرف بل العكس كما قولت لا استطيع اكمال 
 * وانا اسلم التاسك في ساعاته الاخيرة
 */


	return (
		<>
			<MantineProvider
			>
				<ModalsProvider>
					<Box pos="relative">

						<AllRoutesProvider />
						<ToastContainer />
						<ReactQueryDevtools
							initialIsOpen={false}
						/>
					</Box>
				</ModalsProvider>
			</MantineProvider>
		</>
	);
};
export default App;