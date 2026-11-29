import { component$ } from "@builder.io/qwik";
import { useNavigate } from "@builder.io/qwik-city";
import { GITHUB_URL, WHATSAPP_URL } from "~/config/contact";
import { BackIcon, EyeIcon, GithubIcon, GlobeIcon, WhatsappIcon } from "~/icons/icons";
import LangProvider from "~/providers/lang.provider";
import type { ILangProject } from "~/types/lang";
import type { IShotView } from "~/utils/shots";
import { formatViews } from "~/utils/text.util";
import Box from "../box/box";
import ContentProject from "../content-project/content-project";
import EcosystemMenu from "../ecosystem-menu/ecosystem-menu";
import HeaderProject from "../header-project/header-project";
import HtmlContent from "../html-content/html-content";
import IconButton from "../icon-button/icon-button";
import LangButton from "../lang-button/lang-button";
import MainContent from "../main-content/main-content";
import Navbar, { NavItem } from "../navbar/navbar";

interface IProjectProps {
    title: string;
    description: string;
    /** Project text, already rendered from markdown */
    html: string;
    views: number;
    /** Public live site URL */
    url?: string;
    /** Screenshots for the hero carousel */
    shots: IShotView[];
    /** Translated texts of the page */
    labels: ILangProject;
}

/**
 * Project page: top bar, screenshots hero and the project text. Every
 * project uses this same layout; only its data and markdown change.
 */
export default component$<IProjectProps>((props) => {
    const navigate = useNavigate();
    const nav = props.labels.navbar;

    return (
        <LangProvider segments={[]}>
            <Navbar>
                <IconButton q:slot="start" onClick$={() => navigate("..")} title={nav.back}>
                    <BackIcon></BackIcon>
                </IconButton>
                <NavItem title={nav.views} disabled>
                    <EyeIcon></EyeIcon> {formatViews(props.views)}
                </NavItem>
                {props.url && (
                    <NavItem href={props.url} title={nav.visit}>
                        <GlobeIcon></GlobeIcon>
                    </NavItem>
                )}
                <NavItem href={GITHUB_URL} title={nav.github}>
                    <GithubIcon></GithubIcon>
                </NavItem>
                <NavItem href={WHATSAPP_URL} title={nav.whatsapp}>
                    <WhatsappIcon></WhatsappIcon>
                </NavItem>
                <Box px={10}></Box>
                <EcosystemMenu></EcosystemMenu>
                <LangButton></LangButton>
            </Navbar>
            <HeaderProject
                title={props.title}
                description={props.description}
                shots={props.shots}
                url={props.url}
                labels={{ visit: props.labels.visit, ...props.labels.carousel }}
            ></HeaderProject>
            <MainContent>
                <ContentProject q:slot="bottom">
                    <HtmlContent html={props.html}></HtmlContent>
                </ContentProject>
            </MainContent>
        </LangProvider>
    );
});
