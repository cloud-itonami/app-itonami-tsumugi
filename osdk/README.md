<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsumugi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsumugi-v1`
- **Display Name**: Tsumugi Influence Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsumugiInfluenceObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsumugiInfluenceObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InstitutionalPowerNode` (PK: `entityId`) — A node in the institutional power graph representing an organization, agency, or structural entity within the itonami observatory scope.
- `InfluenceEvent` (PK: `eventId`) — A discrete event in the influence-history stream capturing a change in information flow or institutional interaction.
- `ScaleMetric` (PK: `metricId`) — A computed metric representing the scale and reach of an institutional power node or influence pathway.
- `DeclaredBanner` (PK: `bannerId`) — A published banner declaration within the tsumugi observatory, representing a formal statement or disclosure.
- `CoverageReport` (PK: `reportId`) — An aggregated report summarizing institutional coverage and information flow across the observatory scope.
- `SocialPost` (PK: `postId`) — A social media post ingested from ATProto institutional feeds for influence analysis.
