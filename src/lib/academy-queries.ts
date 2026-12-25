import { queryOptions } from '@tanstack/react-query';
import { getAcademyPrices } from './academy.functions';
export const academyPricesOptions = () => queryOptions({ queryKey: ['academy-prices'], queryFn: () => getAcademyPrices(), staleTime: 0 });
