/*
 * Copyright (c) 2026 Contributors to the Eclipse Foundation
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Assisted-by: GPT-6
 */

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const BlueprintLogo: React.ComponentType<React.ComponentProps<'svg'>> =
  require('@site/static/logos/eclipsesdvblueprint_white_title.svg').default;

const ASSOCIATED_BLUEPRINTS_URL =
  'https://github.com/eclipse-sdv-blueprints/blueprints/blob/main/ASSOCIATED_BLUEPRINTS.md';

/**
 * standard:   part of the Eclipse SDV Blueprints project, repository under eclipse-sdv-blueprints.
 * associated: hosted outside the project, see ASSOCIATED_BLUEPRINTS.md in the blueprints repository.
 * archived:   no longer maintained and/or its contributors have been inactive for a while.
 */
type BlueprintKind = 'standard' | 'associated' | 'archived';

type BlueprintItem = {
  title: string;
  kind: BlueprintKind;
  description: JSX.Element;
  /** Repository of the blueprint. */
  repo: string;
  /** Documentation page on this website. Standard blueprints only. */
  docs?: string;
  /** Associated blueprints: proprietary or not generally available components needed to run it. */
  requires?: string;
  /** Associated blueprints: organisation that hosts the repository. */
  hostedBy?: string;
};

const BlueprintList: BlueprintItem[] = [
  {
    title: 'Companion Application',
    kind: 'standard',
    description: (
      <>
        The companion application is an example to showcase how to create a vehicle application which senses and actuates signals in the vehicle for Eclipse Leda with help of Eclipse Velocitas and Eclipse Kuksa .
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/companion-application',
    docs: '/docs/companion-application/',
  },
  {
    title: 'Fleet Management',
    kind: 'standard',
    description: (
      <>
        The truck fleet management blueprint is focused on capitalizing
        on all the data that a fleet of trucks generates. There are also a variety
        of apps and services running on a fleet of vehicles that must be tracked
        and managed.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/fleet-management',
    docs: '/docs/fleet-management/introduction',
  },
  {
    title: 'Service to Signal',
    kind: 'standard',
    description: (
      <>
        The service-to-signal blueprint is an example to showcase how to use the Eclipse uProtocol (https://github.com/eclipse-uprotocol) to make a vehicle service available in a vehicle network and connect the service implementation with potential physical hardware
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/service-to-signal',
    docs: '/docs/service-to-signal/',
  },
  {
    title: 'Insurance and Data Spaces',
    kind: 'archived',
    description: (
      <>
        A showcase for integrating Eclipse Software Defined Vehicle (SDV) and Eclipse Dataspaces for insurance applications. Enable exchange of vehicle and risk events to support risk assesment,
        underwriting processes and customer experiences
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/insurance',
  },
  {
    title: 'Software Orchestration',
    kind: 'standard',
    description: (
      <>
        This blueprint aims to showcase an example of how a proposed in-vehicle software orchestration architecture with connectivity to the cloud can help developers build and manage complex services and applications that tackle advanced scenarios like workload orchestration, scheduling, placement and resilience.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/software-orchestration',
  },
  {
    title: 'ROS Racers',
    kind: 'standard',
    description: (
      <>
        Based on ROS, this blueprint orchestrate and manage the F1Tenth stacks
        that power the miniature vehicles racing around a track. Blueprints documentation
        the best place to get started.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/ros-racer',
    docs: '/docs/ros-racer/',
  },
  {
    title: 'E2E Demo Blueprint',
    kind: 'standard',
    description: (
      <>
        An end-to-end Vehicle E/E Architecture demo combining Fleet Management with a MotorBike Blinker use case using physical Arduino ECUs, CAN bus and Eclipse Ankaios + Kuksa.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/e2e-vehicle-signals',
    docs: '/docs/e2e-demo-blueprint/introduction',
  },
  {
    title: 'CarMate',
    kind: 'standard',
    description: (
      <>
        An AI-powered in-vehicle companion blueprint combining real-time vehicle telemetry, speech processing, and LLM-driven conversational AI to enhance driver well-being, safety, and interaction.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/carmate',
    docs: '/docs/carmate/introduction',
  },
  {
    title: 'Scenario Orchestration',
    kind: 'standard',
    description: (
      <>
        Orchestrates whole vehicle scenarios across multiple nodes with Eclipse Pullpiri, Eclipse Timpani and Eclipse Kuksa, driven by VSS signals. A hardware demo shows time-triggered workloads keeping deterministic timing under CPU load where conventional workloads drift.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/scenario-orchestration',
    docs: '/docs/scenario-orchestration/',
  },
  {
    title: 'Commercial SDV Stack',
    kind: 'standard',
    description: (
      <>
        A commercial software-defined vehicle (SDV) stack blueprint providing essential components and tools for building and managing SDV applications, ensuring seamless integration and operation within the vehicle ecosystem.
      </>
    ),
    repo: 'https://github.com/eclipse-sdv-blueprints/commercial-sdv-stack',
    docs: '/docs/commercial-sdv-stack/',
  },
  {
    title: 'SDV Application Prototyping',
    kind: 'associated',
    description: (
      <>
        A workflow for prototyping SDV applications before vehicle hardware is available: write the application in the digital.auto Playground, deploy it through AosEdge to virtual vehicle devices and follow it on a cloud dashboard, with Eclipse Kuksa and Eclipse Zenoh for vehicle data. The EV Range Extender is the example application.
      </>
    ),
    repo: 'https://github.com/eclipse-autowrx/epam-service-connector/tree/main/eclipse-sdv-blueprint',
    requires: 'AosEdge (AosCloud and AosCore)',
    hostedBy: 'eclipse-autowrx',
  },
];

type IconProps = { d: string };

function Icon({ d }: IconProps) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      <path d={d} />
    </svg>
  );
}

const icons = {
  check: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16 9.5',
  link: 'M7 8h3a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8zM14 8h3a4 4 0 0 1 0 8h-3a4 4 0 0 1 0-8z',
  book: 'M12 6.5v13M12 6.5C10 5 7 4.5 4 4.5v13c3 0 6 .5 8 2c2-1.5 5-2 8-2v-13c-3 0-6 .5-8 2z',
  code: 'M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5',
  external: 'M8 16l8-8M9.5 8H16v6.5',
  archive: 'M3 5h18v4H3zM5 9v10h14V9M10 13h4',
};

const kinds: Record<BlueprintKind, { label: string; icon: string; hint: string }> = {
  standard: {
    label: 'Eclipse SDV Blueprint',
    icon: icons.check,
    hint: 'Part of the Eclipse SDV Blueprints project: open source, reproducible out of the box, governed by the Eclipse Foundation Development Process.',
  },
  associated: {
    label: 'Associated Blueprint',
    icon: icons.link,
    hint: 'Uses Eclipse SDV technologies but needs proprietary or not generally available components. Hosted and maintained outside the Eclipse SDV Blueprints project.',
  },
  archived: {
    label: 'Archived Blueprint',
    icon: icons.archive,
    hint: 'No longer maintained and/or its contributors have been inactive for a while. Kept for reference; it may not work with current versions of its components.',
  },
};

function Badge({ kind }: { kind: BlueprintKind }) {
  const { label, icon, hint } = kinds[kind];
  return (
    <span className={clsx(styles.badge, styles[`badge_${kind}`])} title={hint}>
      <Icon d={icon} />
      {label}
    </span>
  );
}

function Blueprint({ title, kind, description, repo, docs, requires, hostedBy }: BlueprintItem) {
  return (
    <article className={clsx(styles.card, styles[`card_${kind}`])}>
      <Link className={styles.cardHead} to={docs ?? repo}>
        {kind !== 'associated' ? (
          <BlueprintLogo className={styles.blueprintSvg} role="img" aria-label="Eclipse SDV Blueprints" />
        ) : (
          <span className={styles.associatedMark}>
            <Icon d={icons.link} />
          </span>
        )}
        <h3 className={styles.blueprintTitle}>{title}</h3>
        <Badge kind={kind} />
      </Link>
      <div className={styles.cardBody}>
        <p className={styles.description}>{description}</p>
        {(requires || hostedBy) && (
          <dl className={styles.facts}>
            {requires && (
              <div>
                <dt>Requires</dt>
                <dd>{requires}</dd>
              </div>
            )}
            {hostedBy && (
              <div>
                <dt>Hosted by</dt>
                <dd>{hostedBy}</dd>
              </div>
            )}
          </dl>
        )}
      </div>
      <div className={styles.quicklinks}>
        {docs && (
          <Link className={clsx(styles.quicklink, styles.quicklinkPrimary)} to={docs}>
            <Icon d={icons.book} />
            Documentation
          </Link>
        )}
        <Link className={styles.quicklink} href={repo}>
          <Icon d={icons.code} />
          {kind === 'associated' ? 'Repository' : 'GitHub'}
          <Icon d={icons.external} />
        </Link>
      </div>
    </article>
  );
}

type SectionProps = {
  id: string;
  kind: BlueprintKind;
  title: string;
  intro: JSX.Element;
  items: BlueprintItem[];
};

function BlueprintSection({ id, kind, title, intro, items }: SectionProps) {
  return (
    <section id={id} className={clsx(styles.section, styles[`section_${kind}`])}>
      <div className="container">
        <header className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>
            {title}
            <span className={styles.count}>{items.length}</span>
          </h2>
          <p className={styles.sectionIntro}>{intro}</p>
        </header>
        <div className={styles.grid}>
          {items.map((props) => (
            <Blueprint key={props.repo} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomepageFeatures(): JSX.Element {
  const standard = BlueprintList.filter(({ kind }) => kind === 'standard');
  const associated = BlueprintList.filter(({ kind }) => kind === 'associated');
  const archived = BlueprintList.filter(({ kind }) => kind === 'archived');
  return (
    <div className={styles.blueprints}>
      <BlueprintSection
        id="blueprints"
        kind="standard"
        title="Eclipse SDV Blueprints"
        intro={
          <>
            The primary members of the project. Each one runs on open-source, generally available components, can be
            reproduced out of the box and is developed under the Eclipse Foundation Development Process.
          </>
        }
        items={standard}
      />
      {associated.length > 0 && (
        <BlueprintSection
          id="associated-blueprints"
          kind="associated"
          title="Associated Blueprints"
          intro={
            <>
              Solutions that use Eclipse SDV technologies but need proprietary or not generally available components
              to run. They are hosted and maintained by their owners, outside the Eclipse SDV Blueprints project.{' '}
              <Link href={ASSOCIATED_BLUEPRINTS_URL}>About this category</Link>
            </>
          }
          items={associated}
        />
      )}
      {archived.length > 0 && (
        <BlueprintSection
          id="archived-blueprints"
          kind="archived"
          title="Archived Blueprints"
          intro={
            <>
              Blueprints that are no longer maintained and/or whose contributors have been inactive for a while. They
              stay available for reference, but may not work with current versions of the components they use.
            </>
          }
          items={archived}
        />
      )}
    </div>
  );
}
