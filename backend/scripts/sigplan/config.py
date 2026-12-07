"""Fontes e mapeamentos do SIGPLAN. É o arquivo a editar quando a origem mudar.

Colunas anuais ("Previsão Orçamentária 2027") não são listadas ano a ano: o ano é
lido do próprio cabeçalho, então a virada de PPAG não exige mudança aqui.
"""

from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = BACKEND_ROOT / "data" / "sigplan"

SITE = "https://www.sigplan.mg.gov.br"
URL_EXECUCAO = f"{SITE}/v3/RelatoriosPPAG5/RegionalizacaoAcao.asp"

TABELA_EXECUCAO = "tb_sigplan_execucao"
TABELA_ERROS = "tb_sigplan_execucao_erros"

# Tipos aceitos nos mapeamentos.
INT, NUM, TXT, BOOL = "int", "num", "txt", "bool"

BASES = {
    "programas": {
        "relatorio": "base_programas_planejamento.asp?tipo_saida=2&mostraSQL=N&periodo=undefined",
        "arquivo": "programas_planejamento.txt",
        "tabela": "tb_sigplan_programas",
        # A origem repete o programa para cada objetivo estratégico/ODS, com a mesma
        # meta. Por isso as metas são gravadas uma única vez por programa.
        "chave_metas": ["programa_cod"],
        "metas_unicas_por_chave": True,
        "anuais": {"Previsão Orçamentária": ("vr_meta_orcamentaria", NUM)},
        "colunas": {
            "Código do Programa": ("programa_cod", INT),
            "Nome do Programa": ("programa_desc", TXT),
            "Exclusão Lógica do Programa": ("is_deleted_programa", BOOL),
            "Programa Novo": ("is_new_programa", BOOL),
            "Código da Área Temática": ("area_tematica_cod", TXT),
            "Área Temática": ("area_tematica_desc", TXT),
            "Código do Objetivo Estratégico": ("objetivo_estrategico_cod", INT),
            "Objetivo Estratégico": ("objetivo_estrategico_desc", TXT),
            "Código da Diretriz Estratégica": ("diretriz_estrategica_cod", TXT),
            "Diretriz Estratégica": ("diretriz_estrategica_desc", TXT),
            "Justificativa de Inclusão ou Exclusão do Programa": ("justificativa_is_new_programa", TXT),
            "Código do Órgão Responsável pelo Programa": ("orgao_programa_cod", INT),
            "Órgão Responsável pelo Programa": ("orgao_programa_nome", TXT),
            "Código da Unidade Orçamentária Responsável pelo Programa": ("uo_programa_cod", INT),
            "Unidade Orçamentária Responsável pelo Programa": ("uo_programa_nome", TXT),
            "Objetivo": ("objetivo", TXT),
            "Justificativa": ("justificativa", TXT),
            "Tipo de Programa": ("tipo_de_programa", TXT),
            "Horizonte Temporal": ("horizonte_temporal", TXT),
            "Estratégia de Implementação": ("estrategia_de_implementacao", TXT),
            "Unidade Administrativa Responsável pelo Programa": ("ua_programa_nome", TXT),
            "Programa Transposto": ("is_programa_transposto", BOOL),
            "Causas": ("causas", TXT),
            "Título do Objetivo de Desenvolvimento Sustentável": ("ods_titulo", TXT),
            "Subtítulo do Objetivo de Desenvolvimento Sustentável": ("ods_subtitulo", TXT),
        },
    },
    "acoes": {
        "relatorio": "base_acoes_planejamento.asp?tipo_saida=2&mostraSQL=N&periodo=undefined",
        "arquivo": "acoes_planejamento.txt",
        "tabela": "tb_sigplan_acoes",
        # A mesma ação pode aparecer em mais de uma função (ex.: uma versão excluída
        # e outra vigente), com metas diferentes.
        "chave_metas": ["programa_cod", "acao_cod", "uo_acao_cod", "funcao_cod", "is_deleted_acao"],
        "anuais": {
            "Previsão Orçamentária": ("vr_meta_orcamentaria", NUM),
            "Previsão Física": ("vr_meta_fisica", NUM),
        },
        "colunas": {
            "Código do Programa": ("programa_cod", INT),
            "Nome do Programa": ("programa_desc", TXT),
            "Código da Área Temática": ("area_tematica_cod", TXT),
            "Área Temática": ("area_tematica_desc", TXT),
            "Exclusão Lógica do Programa": ("is_deleted_programa", BOOL),
            "Programa Novo": ("is_new_programa", BOOL),
            "Justificativa de Inclusão ou Exclusão do Programa": ("justificativa_is_new_programa", TXT),
            "Código da Unidade Orçamentária Responsável pelo Programa": ("uo_programa_cod", INT),
            "Unidade Orçamentária Responsável pelo Programa": ("uo_programa_nome", TXT),
            "Código da Unidade Orçamentária Responsável pela Ação": ("uo_acao_cod", INT),
            "Unidade Orçamentária Responsável pela Ação": ("uo_acao_nome", TXT),
            "Código da Função": ("funcao_cod", INT),
            "Função": ("funcao_desc", TXT),
            "Código da Subfunção": ("subfuncao_cod", INT),
            "Subfunção": ("subfuncao_desc", TXT),
            "Código do Tipo de Ação": ("identificador_tipo_acao_cod", INT),
            "Tipo de Ação": ("identificador_tipo_acao_desc", TXT),
            "Código da Ação": ("acao_cod", INT),
            "Título da Ação": ("acao_desc", TXT),
            "Código do Identificador de Ação Governamental (IAG)": ("iag_cod", INT),
            "Identificador de Ação Governamental (IAG)": ("iag_desc", TXT),
            "Código do Projeto Estratégico": ("projeto_estrategico_cod", TXT),
            "Projeto Estratégico": ("projeto_estrategico", TXT),
            "Exclusão Lógica da Ação": ("is_deleted_acao", BOOL),
            "Nova Ação": ("is_new_acao", BOOL),
            "Justificativa de Inclusão ou Exclusão da Ação": ("justificativa_is_new_acao", TXT),
            "Transferida para o SISOR": ("is_transferida_sisor", BOOL),
            "Unidade Administrativa Responsável pela Ação": ("ua_acao_nome", TXT),
            "Base legal": ("base_legal", TXT),
            "Finalidade da Ação": ("acao_finalidade", TXT),
            "Descrição da Ação": ("acao_descricao", TXT),
            "Código do Público-alvo": ("publico_alvo_cod", INT),
            "Público-Alvo": ("publico_alvo_desc", TXT),
            "Código do Produto": ("produto_cod", INT),
            "Produto": ("produto_desc", TXT),
            "Especificação do Produto": ("produto_especificacao", TXT),
            "Código da Unidade de Medida do Produto": ("produto_unidade_medida_cod", INT),
            "Unidade de Medida do Produto": ("produto_unidade_medida_desc", TXT),
            "Ação Transposta": ("is_acao_transposta", BOOL),
            "Setor de Governo": ("setor_governo", TXT),
            "Política para mulheres": ("politica_mulheres", TXT),
        },
    },
    "indicadores": {
        "relatorio": "base_indicadores_planejamento.asp?tipo_saida=2&mostraSQL=N&periodo=undefined",
        "arquivo": "indicadores_planejamento.txt",
        "tabela": "tb_sigplan_indicadores_planejamento",
        "chave_metas": ["programa_cod", "indicador"],
        "anuais": {
            "Previsão para": ("previsao", NUM),
            "Em apuração?": ("is_em_apuracao", BOOL),
        },
        "colunas": {
            "Código do Programa": ("programa_cod", INT),
            "Nome do Programa": ("programa_nome", TXT),
            "Exclusão Lógica do Programa": ("is_deleted_programa", BOOL),
            "Indicador": ("indicador", TXT),
            "Exclusão Lógica do Indicador": ("is_deleted_indicador", BOOL),
            "Unidade de Medida": ("unidade_de_medida", TXT),
            "Índice de Referência": ("indice_de_referencia", NUM),
            "Em apuração? (Índice de Referência)": ("is_em_apuracao_indice_de_referencia", BOOL),
            "Data de Apuração": ("dt_apuracao", TXT),
            "Fonte": ("fonte", TXT),
            "Periodicidade": ("periodicidade", TXT),
            "Base Geográfica": ("base_geografica", TXT),
            "Fórmula de Cálculo": ("formula_de_calculo", TXT),
            "Justificativa do Status em apuração da(s) Previsão(es) do(s) Índice(s)": ("justificativa_status_apuracao_previsoes", TXT),
            "Justificativa do Status em apuração do Índice de Referência": ("justificativa_status_apuracao_indice_ref", TXT),
            "Data Alteração": ("updated_at", TXT),
            "Indicador Novo?": ("is_indicador_new", BOOL),
            "Polaridade": ("polaridade", TXT),
        },
    },
    "localizadores": {
        "relatorio": "base_localizadores_planejamento.asp?tipo_saida=2&mostraSQL=N&tipo_rel=5&periodo=undefined",
        "arquivo": "localizadores_Todos_planejamento.txt",
        "tabela": "tb_sigplan_localizadores",
        "chave_metas": ["programa_cod", "acao_cod", "uo_acao_cod", "localizador_cod", "municipio_ibge_cod"],
        "anuais": {
            "Previsão Orçamentária": ("vr_meta_orcamentaria", NUM),
            "Previsão Física": ("vr_meta_fisica", NUM),
        },
        "colunas": {
            "Código do Programa": ("programa_cod", INT),
            "Nome do Programa": ("programa_desc", TXT),
            "Código da Área Temática": ("area_tematica_cod", TXT),
            "Área Temática": ("area_tematica_desc", TXT),
            "Exclusão Lógica do Programa": ("is_deleted_programa", BOOL),
            "Código da Ação": ("acao_cod", INT),
            "Título da Ação": ("acao_desc", TXT),
            "Código do Identificador de Ação Governamental (IAG)": ("iag_cod", INT),
            "Identificador de Ação Governamental (IAG)": ("iag_desc", TXT),
            "Código do Projeto Estratégico": ("projeto_estrategico_cod", TXT),
            "Projeto Estratégico": ("projeto_estrategico_desc", TXT),
            "Código da Função": ("funcao_cod", INT),
            "Função": ("funcao_desc", TXT),
            "Código da Subfunção": ("subfuncao_cod", INT),
            "SubFunção": ("subfuncao_desc", TXT),
            "Código da Unidade Orçamentária Responsável pela Ação": ("uo_acao_cod", INT),
            "Unidade Orçamentária Responsável pela Ação": ("uo_acao_nome", TXT),
            "Exclusão Lógica da Ação": ("is_deleted_acao", BOOL),
            "Código do Localizador": ("localizador_cod", TXT),
            "Exclusão Lógica do Localizador": ("is_deleted_localizador", BOOL),
            "Código da Região Geográfica Intermediária": ("regiao_geografica_cod", INT),
            "Região Geográfica Intermediária": ("regiao_geografica_desc", TXT),
            "Código do Município IBGE": ("municipio_ibge_cod", INT),
            "Código do Município Sigplan": ("municipio_sigplan_cod", INT),
            "Município": ("municipio", TXT),
        },
    },
}
