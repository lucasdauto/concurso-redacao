interface Item {
	rank: number;
	name: string;
	school?: string;
	state?: string;
}

interface WinnersSectionProps {
	title: string;
	message?: string;
	tableId: string;
	items: Item[];
}

export const WinnersSection: React.FC<WinnersSectionProps> = ({title, message, tableId, items}) => {
	const hasSchoolColumn = items.some(item => item.school);
	const hasStateColumn = items.some(items => items.state);

	return (
		<section className="flex w-full items-center justify-center" id={tableId}>
			<div className="grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-8 text-lg font-bold">
				<h2 className="text-center text-lg text-red-600 md:text-3xl">
					{title}
				</h2>
				{message && (
						<div>
							<p className="text-center font-bold text-sm subpixel-antialiased">{message}</p>
						</div>
					)}
				<div className="relative overflow-x-auto shadow-md md:rounded-lg">
					<table className="w-full text-left text-sm text-gray-900">
						<thead className="bg-gray-300 text-xs uppercase  text-gray-700 ">
							<tr>
								{/* <th scope="col" className="px-6 py-3">
									<span className="sr-only">Posição</span>
								</th> */}
								<th scope="col" className="px-6 py-3">
									Nome
								</th>
								{hasSchoolColumn &&(<th scope="col" className="px-6 py-3">
									Escola
								</th>)}	
								{hasStateColumn &&(<th scope="col" className="px-6 py-3">
									Cidade
								</th>)}
							</tr>
						</thead>
						<tbody>
							{items.map((item) => (
								<tr
									key={item.rank}
									className="border-b bg-gray-50 hover:bg-gray-200"
								>
									{/* <th
										scope="row"
										className="whitespace-nowrap px-6 py-4 font-medium"
									>
										{item.rank}
									</th> */}
									<td className="px-6 py-4">{item.name}</td>
									{item.school && (
										<td className="px-6 py-4">{item.school}</td>
									)}
									{item.state && (
										<td  className="px-6 py-4">
											{item.state}
											</td>
									)}
								</tr>
							))}
						</tbody>
					</table>
					
				</div>
			</div>
		</section>
	);
};
