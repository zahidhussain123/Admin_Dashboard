export interface MenuItem {
  id: number;
  title: string;
  url: string;
  icon: string;
}

export interface MenuSection {
  id: number;
  title: string;
  listItems: MenuItem[];
}

export interface TopDealUser {
  id: number;
  img: string;
  username: string;
  email: string;
  amount: string;
}

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}

export interface ChartBoxData {
  color: string;
  icon: string;
  title: string;
  number: number | string;
  dataKey: string;
  percentage: number;
  chartData: ChartDataPoint[];
}

export interface BarChartBoxData {
  title: string;
  color: string;
  dataKey: string;
  chartData: ChartDataPoint[];
}

export interface UserRow {
  id: number;
  img?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  verified?: boolean;
}

export interface ProductRow {
  id: number;
  img: string;
  title: string;
  color: string;
  producer: string;
  price: string;
  createdAt: string;
  inStock?: boolean;
}

export interface SingleUserData {
  id: number;
  title: string;
  img: string;
  info: Record<string, string>;
  chart?: {
    dataKeys: { name: string; color: string }[];
    data: ChartDataPoint[];
  };
  activities?: { time: string; text: string }[];
}

export interface SingleProductData {
  id: number;
  title: string;
  img: string;
  info: Record<string, string>;
  chart?: {
    dataKeys: { name: string; color: string }[];
    data: ChartDataPoint[];
  };
  activities?: { time: string; text: string }[];
}
