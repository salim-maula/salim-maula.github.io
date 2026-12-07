"use client";

import { profile } from "@/data/profile";
import { LocalTime } from "@/components/LocalTime";
import { Blank, Doc, L, Lines, Link, T, Val } from "../code/Code";

export function ContactFile() {
  return (
    <Lines>
      <L><T.kw>package</T.kw> portfolio.contact</L>
      <Blank />
      <L><T.kw>object</T.kw> <T.type>Contact</T.type> {"{"}</L>
      <Blank />
      <L indent={1}><T.kw>const val</T.kw> <T.prop>EMAIL</T.prop> = <Link href={`mailto:${profile.email}`} external={false}>{profile.email}</Link></L>
      <L indent={1}><T.kw>const val</T.kw> <T.prop>LINKEDIN</T.prop> = <Link href={profile.linkedin}>{profile.linkedinLabel}</Link></L>
      <L indent={1}><T.kw>const val</T.kw> <T.prop>PHONE</T.prop> = <Link href={`tel:${profile.phoneHref}`} external={false}>{profile.phone}</Link></L>
      <Val name="location" value={profile.location} />
      <L indent={1}>
        <T.kw>val</T.kw> <T.prop>localTime</T.prop> = <T.str>&quot;<LocalTime />&quot;</T.str>
        <T.cmt>{"  // live"}</T.cmt>
      </L>
      <Val name="availability" value={profile.availability} />
      <Blank />
      <L>{"}"}</L>
      <Blank />
      <Doc title="Have a mobile product to build?">
        <span>I&rsquo;m available for selected freelance work and mobile engineering opportunities. Email is the fastest way to reach me; I work from {profile.location} and am comfortable across time zones.</span>
      </Doc>
      <Blank />
      <L>
        <T.kw>fun</T.kw> <T.fn>startConversation</T.fn>() ={" "}
        <a href={`mailto:${profile.email}`} className="inline-flex h-6 items-center rounded-[4px] bg-blue px-2.5 font-sans text-[12px] font-medium text-white hover:bg-[#6aa9f8]">
          Start a conversation
        </a>
      </L>
    </Lines>
  );
}
