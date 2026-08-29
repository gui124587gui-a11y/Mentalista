import Link from "next/link";
export default function NotFound(){return <div className="page-wrap"><section className="panel result-screen"><div className="result-stamp">ARQUIVO AUSENTE</div><p>O dossiê solicitado não existe ou foi removido.</p><Link className="button" href="/casos">Voltar aos casos</Link></section></div>}
