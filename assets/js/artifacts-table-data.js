window.artifactsTableData = {
  "sv": {
    "labels": {
      "type":        "Typ",
      "category":    "Kategori",
      "useGrouping": "Använd gruppering",
      "clearAll":      "Rensa alla",
      "linkToSection": "Länk till detta avsnitt",
      "headings":      "Rubriker",
      "headingsFull":  "Fullständiga",
      "headingsTitle": "Titel",
      "headingsNone":  "Inga"
    },
    "groupDescriptions": {
      "-str-profile": "Dessa definierar begränsningar på FHIR-resurser för system som följer denna implementationsguide."
      ,"-ex-example": "Detta är exempelinstanser som visar hur data som produceras och konsumeras av system som följer denna implementationsguide kan se ut."
    },
    "rows": [
      { "p":1, "gid":"-str-profile", "g":"Strukturer: Resursprofiler", "n":"Example Patient", "i":"ExamplePatient", "t":"StructureDefinition", "u":"StructureDefinition-ExamplePatient.html", "r":"StructureDefinition/ExamplePatient", "d":"<p>A minimal example profile demonstrating how to define a FHIR profile in the guide.</p>" },
      { "p":1, "gid":"-str-profile", "g":"Strukturer: Resursprofiler", "n":"Stockholm Genomic Patient", "i":"stockholm-genomic-patient", "t":"StructureDefinition", "u":"StructureDefinition-stockholm-genomic-patient.html", "r":"StructureDefinition/stockholm-genomic-patient", "d":"<p>Minimal Patient profile for genomic studies. Exposes only the key elements required: identifier, gender, birthDate and deceased.</p>" },
      { "p":1, "gid":"-str-profile", "g":"Strukturer: Resursprofiler", "n":"Stockholm Genomic ProcedureLaboratory Process", "i":"stockholm-genomic-procedure-laboratory-process", "t":"StructureDefinition", "u":"StructureDefinition-stockholm-genomic-procedure-laboratory-process.html", "r":"StructureDefinition/stockholm-genomic-procedure-laboratory-process", "d":"<p>Represents the laboratory phase of a genomic case and ties together library preparation and nucleic acid sequencing for a specimen. A single genomic study can include multiple laboratory process instances.</p>" },
      { "p":1, "gid":"-str-profile", "g":"Strukturer: Resursprofiler", "n":"Stockholm Genomic Related Person", "i":"stockholm-genomic-related-person", "t":"StructureDefinition", "u":"StructureDefinition-stockholm-genomic-related-person.html", "r":"StructureDefinition/stockholm-genomic-related-person", "d":"<p>The related person profile is used to represent the relationship between the proband and another biological relative. The profile is linked from Patient.link on the proband patient record, and the RelatedPerson resource itself points back to the patient and describes the relationship to the other person.</p>" },
      { "p":1, "gid":"-str-profile", "g":"Strukturer: Resursprofiler", "n":"Stockholm Genomic Specimen", "i":"stockholm-genomic-specimen", "t":"StructureDefinition", "u":"StructureDefinition-stockholm-genomic-specimen.html", "r":"StructureDefinition/stockholm-genomic-specimen", "d":"<p>Profile to store the data about the specimen used in the genomic study. It is also used to relate both procedures and result files to a certain specimen.</p>" },
      { "p":2, "gid":"-ex-example", "g":"Exempel: Exempelinstanser", "n":"Example Patient Example", "i":"ExamplePatientExample", "t":"Patient", "u":"Patient-ExamplePatientExample.html", "r":"Patient/ExamplePatientExample", "d":"<p>A minimal example instance conforming to ExamplePatient.</p>" }
    ]
  }
};
