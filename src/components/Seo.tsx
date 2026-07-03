import { Helmet } from "react-helmet-async";
import { business } from "@/data/site";

type Props = {
  title: string;
  description: string;
  path: string;
};

export default function Seo({ title, description, path }: Props) {
  const fullTitle = `${title} — ${business.fullName}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={path} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={path} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
