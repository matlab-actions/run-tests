// Copyright 2020-2026 The MathWorks, Inc.

import * as scriptgen from "./scriptgen.js";

describe("command generation", () => {
    it.each([
        [undefined, "warning"],
        [false, "warning"],
        [true, "error"],
    ])(
        "handles empty results after the generated script (fail-on-no-tests: %s)",
        (failOnNoTests, action) => {
            expect(scriptgen.generateCommand({ FailOnNoTests: failOnNoTests })).toContain(
                `run(testScript); if isempty(results) ${action}('MATLABActions:NoTestsRun', 'No tests ran. Check the test files and selection filters.'); end;`,
            );
        },
    );

    it("contains genscript invocation with unspecified options", () => {
        const options: scriptgen.RunTestsOptions = {
            JUnitTestResults: "",
            CoberturaCodeCoverage: "",
            HTMLCodeCoverage: "",
            SourceFolder: "",
            PDFTestReport: "",
            HTMLTestReport: "",
            SimulinkTestResults: "",
            CoberturaModelCoverage: "",
            HTMLModelCoverage: "",
            SelectByTag: "",
            SelectByFolder: "",
            Strict: false,
            UseParallel: false,
            OutputDetail: "",
            LoggingLevel: "",
            CodeCoverageMetrics: "",
        };

        const actual = scriptgen.generateCommand(options);

        expect(actual.includes("genscript('Test'")).toBeTruthy();
        expect(actual.includes("'JUnitTestResults',''")).toBeTruthy();
        expect(actual.includes("'CoberturaCodeCoverage',''")).toBeTruthy();
        expect(actual.includes("'HTMLCodeCoverage',''")).toBeTruthy();
        expect(actual.includes("'SourceFolder',''")).toBeTruthy();
        expect(actual.includes("'PDFTestReport',''")).toBeTruthy();
        expect(actual.includes("'HTMLTestReport',''")).toBeTruthy();
        expect(actual.includes("'SimulinkTestResults',''")).toBeTruthy();
        expect(actual.includes("'CoberturaModelCoverage',''")).toBeTruthy();
        expect(actual.includes("'HTMLModelCoverage',''")).toBeTruthy();
        expect(actual.includes("'SelectByTag',''")).toBeTruthy();
        expect(actual.includes("'SelectByFolder',''")).toBeTruthy();
        expect(actual.includes("'Strict',false")).toBeTruthy();
        expect(actual.includes("'UseParallel',false")).toBeTruthy();
        expect(actual.includes("'OutputDetail',''")).toBeTruthy();
        expect(actual.includes("'LoggingLevel',''")).toBeTruthy();
        expect(actual.includes("'Metrics',{}")).toBeTruthy();

        const expected =
            `genscript('Test', 'JUnitTestResults','', 'CoberturaCodeCoverage','', 'HTMLCodeCoverage','',
        'SourceFolder','', 'PDFTestReport','', 'HTMLTestReport','', 'SimulinkTestResults','',
        'CoberturaModelCoverage','', 'HTMLModelCoverage','', 'SelectByTag','', 'SelectByFolder','',
        'Strict',false, 'UseParallel',false, 'OutputDetail','', 'LoggingLevel','',
        'Metrics',{})`.replace(/\s+/g, "");
        expect(actual.replace(/\s+/g, "").includes(expected)).toBeTruthy();
    });

    it("contains genscript invocation with single metrics value", () => {
        const options: scriptgen.RunTestsOptions = {
            CodeCoverageMetrics: "statement",
        };

        const actual = scriptgen.generateCommand(options);

        expect(actual.includes("'Metrics',{'statement'}")).toBeTruthy();
    });

    it("contains genscript invocation with all options specified", () => {
        const options: scriptgen.RunTestsOptions = {
            JUnitTestResults: "test-results/results.xml",
            CoberturaCodeCoverage: "code-coverage/coverage.xml",
            HTMLCodeCoverage: "code-coverage/coverage.html",
            SourceFolder: "source",
            PDFTestReport: "test-results/pdf-results.pdf",
            HTMLTestReport: "test-results/html-results.html",
            SimulinkTestResults: "test-results/simulinkTest.mldatx",
            CoberturaModelCoverage: "test-results/modelcoverage.xml",
            HTMLModelCoverage: "test-results/modelcoverage.html",
            SelectByTag: "FeatureA",
            SelectByFolder: "test/tools;test/toolbox",
            Strict: true,
            UseParallel: true,
            OutputDetail: "Detailed",
            LoggingLevel: "Detailed",
            CodeCoverageMetrics: "mcdc type-size",
        };

        const actual = scriptgen.generateCommand(options);

        expect(actual.includes("genscript('Test'")).toBeTruthy();
        expect(actual.includes("'JUnitTestResults','test-results/results.xml'")).toBeTruthy();
        expect(
            actual.includes("'CoberturaCodeCoverage','code-coverage/coverage.xml'"),
        ).toBeTruthy();
        expect(actual.includes("'HTMLCodeCoverage','code-coverage/coverage.html'")).toBeTruthy();
        expect(actual.includes("'SourceFolder','source'")).toBeTruthy();
        expect(actual.includes("'PDFTestReport','test-results/pdf-results.pdf'")).toBeTruthy();
        expect(actual.includes("'HTMLTestReport','test-results/html-results.html'")).toBeTruthy();
        expect(
            actual.includes("'SimulinkTestResults','test-results/simulinkTest.mldatx'"),
        ).toBeTruthy();
        expect(
            actual.includes("'CoberturaModelCoverage','test-results/modelcoverage.xml'"),
        ).toBeTruthy();
        expect(
            actual.includes("'HTMLModelCoverage','test-results/modelcoverage.html'"),
        ).toBeTruthy();
        expect(actual.includes("'SelectByTag','FeatureA'")).toBeTruthy();
        expect(actual.includes("'SelectByFolder','test/tools;test/toolbox'")).toBeTruthy();
        expect(actual.includes("'Strict',true")).toBeTruthy();
        expect(actual.includes("'UseParallel',true")).toBeTruthy();
        expect(actual.includes("'OutputDetail','Detailed'")).toBeTruthy();
        expect(actual.includes("'LoggingLevel','Detailed'")).toBeTruthy();
        expect(actual.includes("'Metrics',{'mcdc','type-size'}")).toBeTruthy();

        const expected = `genscript('Test',
        'JUnitTestResults','test-results/results.xml',
        'CoberturaCodeCoverage','code-coverage/coverage.xml',
        'HTMLCodeCoverage','code-coverage/coverage.html',
        'SourceFolder','source',
        'PDFTestReport','test-results/pdf-results.pdf',
        'HTMLTestReport','test-results/html-results.html',
        'SimulinkTestResults','test-results/simulinkTest.mldatx',
        'CoberturaModelCoverage','test-results/modelcoverage.xml',
        'HTMLModelCoverage','test-results/modelcoverage.html',
        'SelectByTag','FeatureA',
        'SelectByFolder','test/tools;test/toolbox',
        'Strict',true,
        'UseParallel',true,
        'OutputDetail','Detailed',
        'LoggingLevel','Detailed',
        'Metrics',{'mcdc','type-size'})`.replace(/\s+/g, "");
        expect(actual.replace(/\s+/g, "").includes(expected)).toBeTruthy();
    });
});

describe("code coverage metrics resolution", () => {
    it("uses the metric level when metrics is left at the 'auto' default", () => {
        expect(scriptgen.resolveCodeCoverageMetrics("auto", "decision")).toEqual("decision");
    });

    it("keeps 'auto' when the metric level is also 'auto'", () => {
        expect(scriptgen.resolveCodeCoverageMetrics("auto", "auto")).toEqual("auto");
    });

    it("prefers an explicit metrics value over the metric level", () => {
        expect(scriptgen.resolveCodeCoverageMetrics("mcdc", "decision")).toEqual("mcdc");
    });

    it("keeps an explicit metrics value when the metric level is 'auto'", () => {
        expect(scriptgen.resolveCodeCoverageMetrics("statement", "auto")).toEqual("statement");
    });

    it("keeps an empty metrics value to disable the coverage summary", () => {
        expect(scriptgen.resolveCodeCoverageMetrics("", "auto")).toEqual("");
    });
});
